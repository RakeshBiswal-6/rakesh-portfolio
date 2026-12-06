import React, { useState } from 'react';
import { Box, ExternalLink, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Cube3DIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

function validateEmbedUrl(raw, platform) {
  const trimmed = raw.trim();
  if (!trimmed) return { valid: false, url: '', reason: '' };
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return { valid: false, url: '', reason: 'Use an https:// URL.' };
    }
    if (platform === 'spline' && !parsed.hostname.includes('spline.design')) {
      return { valid: false, url: '', reason: 'Enter a valid my.spline.design scene URL.' };
    }
    if (platform === 'sketchfab' && !parsed.hostname.includes('sketchfab.com')) {
      return { valid: false, url: '', reason: 'Enter a valid sketchfab.com model or embed URL.' };
    }
    // Auto-append /embed for standard Sketchfab model URLs if omitted
    let finalUrl = parsed.toString();
    if (
      platform === 'sketchfab' &&
      finalUrl.includes('/models/') &&
      !finalUrl.includes('/embed')
    ) {
      finalUrl = finalUrl.replace(/\/$/, '') + '/embed';
    }
    return { valid: true, url: finalUrl, reason: '' };
  } catch {
    return { valid: false, url: '', reason: 'Enter a valid URL starting with https://' };
  }
}

export default function External3DShowcase() {
  const { embeds3D } = portfolioData.personal;
  const [platform, setPlatform] = useState('spline');
  const [customInput, setCustomInput] = useState('');
  const [previewState, setPreviewState] = useState({ url: '', error: '' });

  const configuredUrl =
    platform === 'spline' ? embeds3D.splineSceneUrl : embeds3D.sketchfabEmbedUrl;
  const activeUrl = previewState.url || configuredUrl;

  const handleLoadPreview = (e) => {
    e.preventDefault();
    const res = validateEmbedUrl(customInput, platform);
    if (!res.valid) {
      setPreviewState({ url: '', error: res.reason || 'Please paste a URL to preview.' });
      return;
    }
    setPreviewState({ url: res.url, error: '' });
  };

  return (
    <div className="mt-8 rounded-3xl luxury-glass border-white/10 p-6 sm:p-8 hud-frame">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-accentViolet block mb-1">
            SPLINE & SKETCHFAB INTEGRATION
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-white flex items-center gap-2">
            <Cube3DIcon className="w-5 h-5 text-accentBlue" />
            <span>Interactive 3D Scene & Model Embed Studio</span>
          </h3>
        </div>

        <div className="flex items-center gap-2">
          {[
            { id: 'spline', label: 'Spline Scene' },
            { id: 'sketchfab', label: 'Sketchfab Model' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setPlatform(tab.id);
                setPreviewState({ url: '', error: '' });
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
                platform === tab.id
                  ? 'bg-white text-darkBg font-bold'
                  : 'border border-white/15 text-textMuted hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-stretch">
        {/* Left: Live Embed Frame or Setup Card */}
        <div className="lg:col-span-8 min-h-[280px] rounded-2xl border border-white/10 bg-[#04050A] overflow-hidden flex items-center justify-center relative">
          {activeUrl ? (
            <iframe
              title={platform === 'spline' ? 'Spline 3D Scene' : 'Sketchfab 3D Model'}
              src={activeUrl}
              className="w-full h-[320px] border-0"
              allow="autoplay; fullscreen; xr-spatial-tracking"
              loading="lazy"
            />
          ) : (
            <div className="p-6 text-center max-w-md space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-accentBlue/10 border border-accentBlue/30 flex items-center justify-center mx-auto text-accentBlue">
                <Box className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold text-base text-white">
                {platform === 'spline' ? 'Spline Scene Slot Ready' : 'Sketchfab Model Slot Ready'}
              </h4>
              <p className="text-xs text-textMuted leading-relaxed">
                {platform === 'spline'
                  ? 'Publish your scene on spline.design and paste its my.spline.design URL on the right (or set embeds3D.splineSceneUrl in portfolioData.js).'
                  : 'Upload a 3D model on sketchfab.com and paste its model or embed URL on the right (or set embeds3D.sketchfabEmbedUrl in portfolioData.js).'}
              </p>
            </div>
          )}
        </div>

        {/* Right: Interactive URL Tester & Guide */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
          <form onSubmit={handleLoadPreview} className="space-y-3">
            <label htmlFor="embed-url-input" className="text-[11px] font-mono text-textMuted block">
              TEST LIVE {platform.toUpperCase()} URL
            </label>
            <input
              id="embed-url-input"
              type="url"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder={
                platform === 'spline'
                  ? 'https://my.spline.design/...'
                  : 'https://sketchfab.com/models/.../embed'
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#04050A] border border-white/10 focus:border-accentViolet focus:outline-none text-xs text-white font-mono placeholder:text-neutral-600"
            />
            {previewState.error && (
              <div className="flex items-center gap-1.5 text-[11px] text-rose-300 font-mono">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{previewState.error}</span>
              </div>
            )}
            {previewState.url && (
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-300 font-mono">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Live embed loaded</span>
              </div>
            )}
            <button
              type="submit"
              className="w-full py-2.5 rounded-full text-xs font-mono font-semibold text-darkBg bg-white hover:bg-accentSilver transition-all"
            >
              LOAD LIVE EMBED
            </button>
          </form>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2 text-[11px] font-mono text-textMuted">
            <div className="text-accentSilver font-semibold">Supported Platforms</div>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://spline.design"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-accentBlue hover:text-white"
              >
                <span>Spline</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span>·</span>
              <a
                href="https://sketchfab.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-accentViolet hover:text-white"
              >
                <span>Sketchfab</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
