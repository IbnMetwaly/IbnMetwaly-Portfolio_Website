import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface CertificateModalProps {
    certificateUrl: string;
    trigger: React.ReactNode;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

const imageFile = /\.(avif|gif|jpe?g|png|webp)(?:[?#]|$)/i;

function CertificatePreview({ certificateUrl }: { certificateUrl: string }) {
    const { i18n, t } = useTranslation();
    const arabic = i18n.language.startsWith('ar');
    const [zoomed, setZoomed] = React.useState(false);
    const [unavailable, setUnavailable] = React.useState(false);
    const fileUrl = certificateUrl.split('#')[0];

    if (!imageFile.test(fileUrl)) {
        return (
            <div className="flex min-h-0 flex-1 flex-col">
                <iframe src={fileUrl + '#view=Fit&toolbar=1&navpanes=0'}
                    title={t('nav.viewCertificate')} className="min-h-0 w-full flex-1 border-0"
                    sandbox="allow-scripts allow-same-origin" />
                <a href={fileUrl} target="_blank" rel="noopener noreferrer"
                    className="shrink-0 self-center px-4 py-2 text-sm underline">
                    {arabic ? 'فتح ملف PDF في علامة تبويب جديدة' : 'Open PDF in a new tab'}
                </a>
            </div>
        );
    }

    if (unavailable) return (
        <p role="status" className="grid flex-1 place-items-center p-4 text-center">
            {arabic ? 'معاينة الشهادة غير متاحة.' : 'Certificate preview unavailable.'}
        </p>
    );

    return (
        <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex shrink-0 justify-center border-b px-3 py-2 dark:border-neutral-800">
                <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(value => !value)}
                    className="rounded-md border px-3 py-1.5 text-sm font-medium focus-visible:outline focus-visible:outline-2 dark:border-neutral-700">
                    {arabic ? 'تكبير' : 'Zoom in'}
                </button>
            </div>
            <div tabIndex={zoomed ? 0 : undefined} className="min-h-0 flex-1 overflow-auto bg-neutral-100 dark:bg-neutral-900">
                <img src={fileUrl} alt={arabic ? 'صورة الشهادة' : 'Certificate scan'}
                    onError={() => setUnavailable(true)} className="block max-w-none object-contain"
                    style={{ width: zoomed ? '175%' : '100%', height: zoomed ? '175%' : '100%' }} />
            </div>
        </div>
    );
}

export default function CertificateModal({ certificateUrl, trigger, open, onOpenChange }: CertificateModalProps) {
    const { t } = useTranslation();

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Trigger asChild>
                {trigger}
            </Dialog.Trigger>

            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
                <Dialog.Content className="fixed left-[50%] top-[50%] z-50 flex flex-col w-[95vw] h-[90vh] max-w-5xl translate-x-[-50%] translate-y-[-50%] gap-0 border border-neutral-200 dark:border-neutral-800 bg-background-light-surface dark:bg-background-dark-surface p-0 shadow-xl-light dark:shadow-xl-dark duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-xl overflow-hidden">

                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-neutral-200 dark:border-neutral-800 bg-background-light-surface dark:bg-background-dark-surface shrink-0">
                        <Dialog.Title className="text-h3 font-semibold text-neutral-900 dark:text-neutral-100">
                            {t('nav.viewCertificate')}
                        </Dialog.Title>
                        <Dialog.Close className="rounded-full p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 opacity-70 ring-offset-background-light-surface dark:ring-offset-background-dark-surface transition-all hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:pointer-events-none">
                            <X className="h-5 w-5 text-neutral-900 dark:text-neutral-100" />
                            <span className="sr-only">Close</span>
                        </Dialog.Close>
                    </div>

                    <CertificatePreview key={certificateUrl} certificateUrl={certificateUrl} />
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
