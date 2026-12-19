import {describe,it,expect,vi,beforeAll,afterEach} from 'vitest'
import {cleanup,render,fireEvent,waitFor,screen} from '@testing-library/react'
import {act} from 'react'
import App from '../App'
import i18n from '../i18n'

vi.mock('@vercel/analytics/react',()=>({Analytics:()=>null}))
beforeAll(()=>{
  window.matchMedia=vi.fn().mockReturnValue({matches:false,addEventListener:vi.fn(),removeEventListener:vi.fn()})
  window.HTMLElement.prototype.scrollIntoView=vi.fn()
  window.HTMLDialogElement.prototype.showModal=function(){this.open=true}
  window.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new Event('close'))}
  vi.stubGlobal('IntersectionObserver',class{observe(){} unobserve(){} disconnect(){}})
})
afterEach(cleanup)
function openPage(path:string){
  history.replaceState({},'',path)
  render(<App/>)
}
describe('Two-page preview',()=>{
  for(const [path,id] of Object.entries({
    '/about#story':'about','/about#impact':'impact','/about#journey':'journey',
    '/about#philosophy':'philosophy','/awards':'recognition','/contact':'contact',
    '/skills':'skills','/certifications':'certifications','/journey':'journey','/philosophy':'philosophy','/about':'about'
  })){
    it('focuses '+path,async()=>{
      openPage(path)
      await waitFor(()=>expect(document.activeElement?.id).toBe(id),{timeout:4000})
    })
  }
  it('links the ENS role to the project in both languages',async()=>{
    openPage('/journey')
    const link=await screen.findByText('Explore Preparing Future Writers')
    expect(link.getAttribute('href')).toBe('https://aacens.wixsite.com/futurewriters')
    expect(link.closest('.pf-role')?.textContent).toContain('Emirates National School')
    await act(async()=>{await i18n.changeLanguage('ar')})
    const arabic=screen.getByText('استكشف مشروع إعداد كتّاب المستقبل')
    expect(arabic.getAttribute('href')).toBe('https://aacens.wixsite.com/futurewriters')
    await act(async()=>{await i18n.changeLanguage('en')})
  })
  it('switches all downloads, direction, menu, theme and timeline',async()=>{
    openPage('/')
    await screen.findByText('High School Arabic Language Learning Coach')
    expect(document.querySelectorAll('.pf-role')).toHaveLength(5)
    for(const lang of ['en','ar','en']){
      await act(async()=>{await i18n.changeLanguage(lang)})
      const links=document.querySelectorAll('a[download]')
      expect(links).toHaveLength(3)
      links.forEach(a=>expect(a.getAttribute('href')).toBe('/cv/'+lang+'.pdf'))
      expect(document.documentElement.dir).toBe(lang==='ar'?'rtl':'ltr')
      expect(document.querySelector('.pf-role h3')?.textContent).toContain(lang==='ar'?'مدرب تعلم':'High School')
    }
    const menu=screen.getByRole('button',{name:'Menu'})
    fireEvent.click(menu)
    expect(menu.getAttribute('aria-expanded')).toBe('true')
    fireEvent.keyDown(menu,{key:'Escape'})
    expect(menu.getAttribute('aria-expanded')).toBe('false')
    fireEvent.click(screen.getByRole('button',{name:'Dark mode'}))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })
  it('keeps the complete redacted gallery, featured order and filters',async()=>{
    openPage('/certifications')
    await screen.findByText('Digital badges')
    expect(document.querySelectorAll('.cg-hero-badge, .cg-card')).toHaveLength(38)
    expect(Array.from(document.querySelectorAll('.cg-featured h3'),n=>n.textContent)).toEqual(['Educational Leadership License','Teaching Arabic as a Foreign Language','Pedagogy and Teaching Skills'])
    fireEvent.click(screen.getByRole('button',{name:'Licences'}))
    expect(document.querySelectorAll('[data-testid="credential-grid"] img[src$="-redacted.webp"]')).toHaveLength(2)
    fireEvent.click(document.querySelector('.cg-zoom')!)
    const zoom=await screen.findByRole('button',{name:'Zoom in'})
    fireEvent.click(zoom)
    expect(zoom.getAttribute('aria-pressed')).toBe('true')
  })
  it('shows the results, opens the reader and restores focus',async()=>{
    openPage('/impact')
    await screen.findByText('14,000 → 31,000+')
    screen.getByText('75% → 96.5%')
    screen.getByText('83%')
    for(const button of Array.from(document.querySelectorAll<HTMLButtonElement>('.pf-message'))){
      fireEvent.click(button)
      const dialog=document.querySelector('dialog')!
      expect(dialog.open).toBe(true)
      expect(dialog.querySelector('img')?.getAttribute('src')).toBe(button.querySelector('img')?.getAttribute('src'))
      fireEvent.click(screen.getByText('Zoom'))
      expect(dialog.querySelector('[data-zoom=true]')).toBeTruthy()
      fireEvent.click(screen.getByText('Close'))
      expect(document.activeElement===button).toBe(true)
    }
    fireEvent.error(document.querySelector('.pf-message img')!)
    expect(screen.getByText(/could not be loaded/)).toBeTruthy()
  })
})

for(const lang of ['en','ar']){
  it('plays Rawabet in '+lang+' with a retry and replay',async()=>{
    await i18n.changeLanguage(lang)
    openPage('/arabic-lab')
    const ar=lang==='ar'
    const check=await screen.findByText(ar?'تحقّق':'Check group')
    const tiles=()=>Array.from(document.querySelectorAll<HTMLButtonElement>('.lab-grid button'))
    expect(tiles()).toHaveLength(16)
    tiles().slice(0,4).forEach(b=>fireEvent.click(b))
    fireEvent.click(check)
    expect(document.querySelectorAll('.lab-answer')).toHaveLength(0)
    fireEvent.click(screen.getByText(ar?'إلغاء التحديد':'Clear'))
    fireEvent.click(screen.getByText(ar?'تلميح':'Hint'))
    expect(document.querySelector('.lab-status')?.textContent).toContain(ar?'استعارة':'borrow')
    fireEvent.click(screen.getByText(ar?'خلط':'Shuffle'))
    for(const words of ['كِتاب قارِئ رَفّ مَكْتَبة','مِيزان دُكّان بائِع سُوق','نَخْلة نَواة سَعَف رُطَب','تَذْكِرة حافِلة سائِق مَحَطّة']){
      words.split(' ').forEach(w=>fireEvent.click(screen.getByText(w)))
      fireEvent.click(check)
    }
    expect(document.querySelectorAll('.lab-answer')).toHaveLength(4)
    expect(tiles()).toHaveLength(0)
    fireEvent.click(screen.getByText(ar?'العب مجددًا':'Play again'))
    expect(tiles()).toHaveLength(16)
    await act(async()=>{await i18n.changeLanguage('en')})
  })
}
