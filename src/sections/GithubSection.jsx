import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Star, GitFork, Users, ArrowUpRight, Orbit, RefreshCw } from 'lucide-react';
import { GithubIcon } from '../components/Icons';
import { portfolioData } from '../data/portfolioData';

export default function GithubSection() {
  const { github } = portfolioData;
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [liveError, setLiveError] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchGithub = async () => {
      try {
        setLoading(true);
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${github.username}`),
          fetch(`https://api.github.com/users/${github.username}/repos?sort=updated&per_page=4`),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API unavailable');
        }

        const userData = await userRes.json();
        const reposData = await reposRes.json();

        if (active) {
          setProfile(userData);
          setRepos(Array.isArray(reposData) ? reposData : []);
          setLiveError(false);
        }
      } catch {
        if (active) {
          setLiveError(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchGithub();
    return () => {
      active = false;
    };
  }, [github.username]);

  const displayedRepos =
    repos.length > 0
      ? repos.map((r) => ({
          name: r.name,
          desc: r.description || 'Repository hosted on GitHub.',
          language: r.language || 'Code',
          stars: r.stargazers_count,
          forks: r.forks_count,
          url: r.html_url,
          isLive: true,
        }))
      : github.featuredRepos.map((r) => ({ ...r, isLive: false }));

  return (
    <section id="github" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-14">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-mono uppercase tracking-[0.25em] text-accentViolet mb-2 flex items-center gap-2"
        >
          <Orbit className="w-3.5 h-3.5" />
          <span>08 / DEVELOPER CONTROL ROOM</span>
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-luxury-silver"
        >
          GITHUB & OPEN SOURCE
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.14 }}
          className="text-textMuted text-sm max-w-xl mt-3 font-sans"
        >
          Live public repository telemetry for @{github.username}.
        </motion.p>
      </div>

      {/* Live Telemetry Banner */}
      <div className="p-6 sm:p-8 rounded-3xl luxury-glass border-white/10 mb-8 hud-frame">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-2xl bg-accentViolet/15 border border-accentViolet/30">
              <GithubIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                @{github.username}
              </h3>
              <p className="text-xs font-mono text-textMuted flex items-center gap-2">
                {loading ? (
                  <>
                    <RefreshCw className="w-3 h-3 animate-spin text-accentBlue" />
                    <span>Syncing live GitHub API...</span>
                  </>
                ) : liveError ? (
                  <span>Live API rate-limited / offline — displaying verified links</span>
                ) : (
                  <span className="text-emerald-400">Live GitHub API Connected</span>
                )}
              </p>
            </div>
          </div>

          <a
            href={github.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-darkBg bg-white hover:bg-accentSilver px-5 py-2.5 rounded-full transition-all w-fit"
          >
            <span>OPEN GITHUB PROFILE</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Live Stats (Only real API values when available) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-accentBlue" />
            <div>
              <div className="text-xl font-display font-bold text-white">
                {profile ? profile.public_repos : 'GitHub'}
              </div>
              <div className="text-[11px] font-mono text-textMuted">
                {profile ? 'Public Repositories' : 'Repositories on Profile'}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
            <Users className="w-5 h-5 text-accentViolet" />
            <div>
              <div className="text-xl font-display font-bold text-white">
                {profile ? profile.followers : 'Open Source'}
              </div>
              <div className="text-[11px] font-mono text-textMuted">
                {profile ? 'GitHub Followers' : 'Active Builder'}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
            <Star className="w-5 h-5 text-accentBlue" />
            <div>
              <div className="text-xl font-display font-bold text-white">
                {profile
                  ? repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
                  : 'Verified'}
              </div>
              <div className="text-[11px] font-mono text-textMuted">
                {profile ? 'Recent Repo Stars' : 'Direct GitHub Links'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Repositories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayedRepos.map((repo) => (
          <a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="p-5 rounded-2xl luxury-glass luxury-glass-hover border-white/10 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h4 className="font-bold text-white text-base group-hover:text-accentBlue transition-colors truncate">
                  {repo.name}
                </h4>
                <span className="text-[10px] font-mono text-accentViolet px-2 py-0.5 rounded-full bg-accentViolet/10 shrink-0">
                  {repo.isLive ? 'Live Repo' : 'Portfolio'}
                </span>
              </div>
              <p className="text-xs text-textMuted font-sans leading-relaxed mb-4">
                {repo.desc}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs font-mono text-textMuted">
              <span className="flex items-center gap-1.5 text-accentSilver">
                <span className="w-2 h-2 rounded-full bg-accentBlue" />
                {repo.language}
              </span>

              {repo.isLive ? (
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5" />
                    {repo.forks}
                  </span>
                </div>
              ) : (
                <span className="inline-flex items-center gap-1 text-accentBlue">
                  <span>Inspect</span>
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              )}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
