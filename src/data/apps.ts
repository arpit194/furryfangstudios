import sheruBhaiRunPolicyMd from '../privacy-policies/sherubhairun.md?raw'
import wallRushPolicyMd from '../privacy-policies/wallrush.md?raw'
import hiddenBlocksThumb from '../assets/hiddenblocks-icon.webp'
import hiddenBlocksPolicyMd from '../privacy-policies/hiddenblocks.md?raw'
import dhaaraThumb from '../assets/dhaara-icon.webp'
import dhaaraPolicyMd from '../privacy-policies/dhaara.md?raw'
import zeroBrakeThumb from '../assets/zerobrake-icon.webp'
import zeroBrakePolicyMd from '../privacy-policies/zerobrake.md?raw'
import tinytrialsThumb from '../assets/tinytrials-thumb.png'
import tinytrialsPolicyMd from '../privacy-policies/tinytrials.md?raw'
import infiniteTicTacToeThumb from '../assets/infinitetictactoe-icon.webp'
import infiniteTicTacToePolicyMd from '../privacy-policies/infinitetictactoe.md?raw'
import polyArtBowlingThumb from '../assets/polyartbowling-icon.webp'
import polyArtBowlingPolicyMd from '../privacy-policies/polyartbowling.md?raw'

export interface AppInfo {
  id: string
  name: string
  platform: 'Android' | 'iOS' | 'Android & iOS'
  thumbnail?: string
  policyUpdated: string
  /** Short, plain-language answers shown above the full policy text. */
  policyGlance: { label: string; detail: string }[]
  /** Each game's policy is its own .md file - edit the content there without
   * touching any component code. Different games can have genuinely
   * different data practices (accounts, ad networks, backend services), so
   * this is never a shared/templated document. */
  policyMarkdown: string
}

export const apps: Record<string, AppInfo> = {
  sherubhairun: {
    id: 'sherubhairun',
    name: 'Sheru Bhai Run',
    platform: 'Android',
    policyUpdated: 'December 25, 2026',
    policyGlance: [
      { label: 'No accounts', detail: "You don't sign up or log in — nothing to link to your identity." },
      { label: 'Progress stays on your phone', detail: 'Your scores, coins, outfits and settings live on your device only.' },
      { label: 'Ads via Google AdMob', detail: 'Standard ad-serving data, with consent options where the law requires them.' },
      { label: 'Stats and crash reports via Firebase', detail: 'How the game is played and where it crashes, without your name or contact details.' },
      { label: 'Purchases via Google Play', detail: 'We never see your card, UPI or bank details. Unity, which connects the game to Google Play, receives purchase and device details.' },
    ],
    policyMarkdown: sheruBhaiRunPolicyMd,
  },
  wallrush: {
    id: 'wallrush',
    name: 'Wall Rush',
    platform: 'Android',
    policyUpdated: 'December 22, 2026',
    policyGlance: [
      { label: 'No accounts', detail: "You don't sign up or log in — nothing to link to your identity." },
      { label: 'Progress stays on your phone', detail: 'Your game progress and settings live on your device only.' },
      { label: 'Ads via Google AdMob', detail: 'Standard ad-serving data, with a consent dialog where the law requires it.' },
      { label: 'Built with Unity', detail: 'The engine the app runs on, alongside any of its own enabled services.' },
    ],
    policyMarkdown: wallRushPolicyMd,
  },
  hiddenblocks: {
    id: 'hiddenblocks',
    name: 'Hidden Blocks',
    platform: 'Android',
    thumbnail: hiddenBlocksThumb,
    policyUpdated: 'December 16, 2026',
    policyGlance: [
      { label: 'No accounts', detail: "You don't sign up or log in — nothing to link to your identity." },
      { label: 'Progress stays on your phone', detail: 'Completed levels, XP and preferences live on your device only.' },
      { label: 'Ads and crash reports', detail: 'Third-party SDKs (AdMob, Unity) collect standard ad and diagnostic data.' },
      { label: 'Consent where required', detail: 'EEA, UK and Switzerland players get a Google consent dialog before personalised ads.' },
    ],
    policyMarkdown: hiddenBlocksPolicyMd,
  },
  dhaara: {
    id: 'dhaara',
    name: 'Dhaara',
    platform: 'Android',
    thumbnail: dhaaraThumb,
    policyUpdated: 'December 11, 2026',
    policyGlance: [
      { label: 'No accounts', detail: "You don't sign up or log in — nothing to link to your identity." },
      { label: 'Progress stays on your phone', detail: 'Your river, coins, upgrades and settings live on your device only.' },
      { label: 'No analytics', detail: 'The game itself collects nothing: no stats, no crash reports.' },
      { label: 'Ads via Google AdMob', detail: 'Standard ad-serving data, with consent options where the law requires them.' },
    ],
    policyMarkdown: dhaaraPolicyMd,
  },
  zerobrake: {
    id: 'zerobrake',
    name: 'Zero Brake',
    platform: 'Android',
    thumbnail: zeroBrakeThumb,
    policyUpdated: 'October 12, 2026',
    policyGlance: [
      { label: 'No accounts', detail: "You don't sign up or log in — nothing to link to your identity." },
      { label: 'Progress stays on your phone', detail: 'Your save (scores, coins, garage, settings) lives on your device only.' },
      { label: 'Ads via Google AdMob', detail: 'Standard ad-serving data, with consent options where the law requires them.' },
      { label: 'Anonymous stats via Firebase', detail: 'Gameplay statistics and crash reports, with the same consent choice as ads.' },
    ],
    policyMarkdown: zeroBrakePolicyMd,
  },
  tinytrials: {
    id: 'tinytrials',
    name: 'Tiny Trials',
    platform: 'Android',
    thumbnail: tinytrialsThumb,
    policyUpdated: 'August 13, 2026',
    policyGlance: [
      { label: 'No accounts', detail: "You don't sign up or log in — nothing to link to your identity." },
      { label: 'No servers', detail: 'Names and settings you enter stay on your device only.' },
      { label: 'Ads via Google AdMob', detail: 'The only outside data collection is standard ad-serving data.' },
    ],
    policyMarkdown: tinytrialsPolicyMd,
  },
  infinitetictactoe: {
    id: 'infinitetictactoe',
    name: 'Infinite Tic Tac Toe',
    platform: 'Android',
    thumbnail: infiniteTicTacToeThumb,
    policyUpdated: 'August 14, 2026',
    policyGlance: [
      { label: 'Approximate location', detail: 'Derived from IP address (not GPS), used for in-app features and anonymized usage trends.' },
      { label: 'Ads via Google AdMob', detail: 'Standard ad-serving data — advertising ID, device info, approximate location.' },
      { label: 'Built with Unity', detail: 'The engine the app runs on, alongside any of its own enabled services.' },
    ],
    policyMarkdown: infiniteTicTacToePolicyMd,
  },
  polyartbowling: {
    id: 'polyartbowling',
    name: 'PolyArt Bowling',
    platform: 'Android',
    thumbnail: polyArtBowlingThumb,
    policyUpdated: 'August 14, 2026',
    policyGlance: [
      { label: 'Approximate location', detail: 'Derived from IP address (not GPS), used for in-app features and anonymized usage trends.' },
      { label: 'Ads via Google AdMob', detail: 'Standard ad-serving data — advertising ID, device info, approximate location.' },
      { label: 'Built with Unity', detail: 'The engine the app runs on, alongside any of its own enabled services.' },
    ],
    policyMarkdown: polyArtBowlingPolicyMd,
  },
}

export function getApp(id: string | undefined): AppInfo | undefined {
  if (!id) return undefined
  return apps[id]
}
