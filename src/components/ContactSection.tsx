import { useState } from 'react';
import type { MouseEvent } from 'react';

export default function ContactSection() {
  const [buttonFeedback, setButtonFeedback] = useState<'phone' | 'email' | 'pdf' | 'pdf-missing' | null>(null);
  const pdfUrl = '/assets/pdf/huangqi-portfolio-2026.pdf';

  const showFeedback = (type: typeof buttonFeedback) => {
    setButtonFeedback(type);
    window.setTimeout(() => setButtonFeedback(null), 1500);
  };

  const fallbackCopy = (text: string) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  };

  const handleCopy = async (text: string, type: 'phone' | 'email') => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        fallbackCopy(text);
      }
      showFeedback(type);
    } catch (error) {
      fallbackCopy(text);
      showFeedback(type);
    }
  };

  const copyPhone = () => {
    void handleCopy('136-5072-4217', 'phone');
  };

  const copyEmail = async () => {
    void handleCopy('37014753@qq.com', 'email');
  };

  const handleDownload = async (event: MouseEvent<HTMLAnchorElement>) => {
    try {
      const response = await fetch(pdfUrl, { method: 'HEAD' });
      if (!response.ok) {
        event.preventDefault();
        console.warn('PDF file not found:', pdfUrl);
        showFeedback('pdf-missing');
        return;
      }
      showFeedback('pdf');
    } catch (error) {
      event.preventDefault();
      console.warn('PDF file not found:', pdfUrl);
      showFeedback('pdf-missing');
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t-[3px] border-ink bg-[#F8F5EB] py-16 text-ink md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#fff7d8]/80 via-[#f8f5eb] to-transparent"
      />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.95fr_0.82fr] md:items-center md:px-8">
        <div className="order-2 md:order-1">
          <div className="mb-4 flex items-center gap-3">
            <p className="text-sm font-black uppercase text-graphite md:text-base">Contact</p>
            <span className="h-px w-10 bg-ink/25" />
            <span className="text-xs font-black uppercase tracking-[0.14em] text-ink/45">keep in touch</span>
          </div>
          <div className="flex items-start gap-3">
            <h2 className="text-3xl font-bold leading-tight md:text-5xl">保持联系</h2>
            <img
              alt=""
              aria-hidden="true"
              className="mt-1 h-10 w-10 rotate-[-7deg] object-contain drop-shadow-[3px_3px_0_rgba(255,201,0,0.42)] md:h-12 md:w-12"
              src="/assets/profile/contact-doodle.png"
            />
          </div>
          <p className="mt-6 max-w-2xl text-base leading-7 text-graphite md:text-lg md:leading-8">
            如果你正在寻找一位既能想创意、写内容，也能理解产品、推动项目落地的人，欢迎和我聊聊。
          </p>

          <div className="mt-8 inline-block w-full max-w-md rotate-[-0.6deg] rounded-[14px] border-2 border-ink bg-[#fffdf6] p-5 text-ink shadow-[7px_7px_0_rgba(255,201,0,0.9)]">
            <p className="text-lg font-bold md:text-xl">黄琦 / 77</p>
            <div className="mt-4 grid gap-3 text-sm font-bold md:text-base">
              <p className="flex flex-wrap items-baseline gap-2">
                <span className="text-xs font-black uppercase tracking-[0.12em] text-ink/55">Email</span>
                <span>37014753@qq.com</span>
              </p>
              <p className="flex flex-wrap items-baseline gap-2">
                <span className="text-xs font-black uppercase tracking-[0.12em] text-ink/55">Phone</span>
                <span>136-5072-4217</span>
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              className="rounded-full border-2 border-ink bg-[var(--accent-yellow)] px-5 py-2.5 text-sm font-black text-ink md:px-6 md:py-3 md:text-base"
              onClick={copyPhone}
              type="button"
            >
              {buttonFeedback === 'phone' ? '已复制电话' : '复制电话'}
            </button>
            <button
              className="rounded-full border-2 border-ink bg-white px-5 py-2.5 text-sm font-black text-ink md:px-6 md:py-3 md:text-base"
              onClick={copyEmail}
              type="button"
            >
              {buttonFeedback === 'email' ? '已复制邮箱' : '复制邮箱'}
            </button>
            <a
              className="rounded-full border-2 border-ink bg-white px-5 py-2.5 text-sm font-black text-ink md:px-6 md:py-3 md:text-base"
              download
              href={pdfUrl}
              onClick={handleDownload}
              rel="noreferrer"
              target="_blank"
            >
              {buttonFeedback === 'pdf-missing'
                ? '文件暂未找到'
                : buttonFeedback === 'pdf'
                  ? '正在下载'
                  : '下载作品集 PDF'}
            </a>
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-[420px] md:order-2 md:max-w-[460px] md:justify-self-end">
          <div className="image-frame relative rotate-[0.5deg] shadow-[7px_7px_0_#ffc900]">
            <img
              alt="联系区工作桌面"
              className="aspect-square w-full rounded-[8px] object-contain"
              src="/assets/contact/contact-desk.png"
            />
            <img
              alt=""
              aria-hidden="true"
              className="absolute -bottom-4 -left-3 h-14 w-14 rotate-[-8deg] object-contain drop-shadow-[4px_4px_0_rgba(255,201,0,0.45)] md:h-16 md:w-16"
              src="/assets/profile/contact-doodle.png"
            />
            <div className="absolute -right-1 -top-4 rotate-3 rounded-[6px] border-2 border-ink bg-[var(--accent-yellow)] px-3 py-1.5 text-sm font-black text-ink md:px-4 md:py-2 md:text-base">
              let's talk
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
