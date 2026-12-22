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
  it('shows CV highlights in expandable bilingual career entries',async()=>{
    openPage('/journey')
    await screen.findByText('High School Arabic Language Learning Coach')
    const cards=document.querySelectorAll<HTMLDetailsElement>('.career .pf-role details')
    expect(cards).toHaveLength(5)
    const aldar=cards[1]
    fireEvent.click(aldar.querySelector('summary')!)
    expect(aldar.open).toBe(true)
    expect(aldar.textContent).toContain('14,000 to 31,000+ in four months')
    expect(aldar.textContent).toContain('75% to 96.5%')
    const button=aldar.querySelector('button')!
    fireEvent.click(button)
    const dialog=aldar.querySelector('dialog')!
    expect(dialog.open).toBe(true)
    fireEvent.click(dialog.querySelector('button')!)
    await waitFor(()=>expect(document.activeElement===button).toBe(true))
    await act(async()=>{await i18n.changeLanguage('ar')})
    expect(aldar.textContent).toContain('خلال أربعة أشهر')
    await act(async()=>{await i18n.changeLanguage('en')})
  })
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
    await screen.findByRole('dialog',{}, {timeout:8000})
    const zoom=await screen.findByRole('button',{name:'Zoom in'}, {timeout:8000})
    fireEvent.click(zoom)
    expect(zoom.getAttribute('aria-pressed')).toBe('true')
  },12000)
  it('offers a populated email draft when direct messaging fails',async()=>{
    const previousFetch=globalThis.fetch
    globalThis.fetch=vi.fn().mockRejectedValue(new Error('Unavailable'))
    try {
      openPage('/contact')
      await waitFor(()=>expect(document.querySelector('#name')).toBeTruthy())
      for(const [id,value] of Object.entries({name:'Example Visitor',email:'visitor@example.com',subject:'Collaboration',message:'A sample message'})){
        fireEvent.change(document.querySelector('#'+id)!,{target:{value}})
      }
      fireEvent.submit(document.querySelector('#name')!.closest('form')!)
      const link=await screen.findByRole('link',{name:'Open email draft'})
      const href=decodeURIComponent(link.getAttribute('href')!)
      expect(href).toContain('mailto:k.metwaly@hotmail.com')
      expect(href).toContain('Collaboration')
      expect(href).toContain('A sample message')
      expect((document.querySelector('#message') as HTMLTextAreaElement).value).toBe('A sample message')
    } finally {
      globalThis.fetch=previousFetch
    }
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
