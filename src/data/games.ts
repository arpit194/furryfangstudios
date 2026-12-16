import type { Screenshot } from './assetPacks'
import hiddenBlocksIcon from '@/assets/hiddenblocks-icon.webp'
import hbTitle from '@/assets/games/hiddenblocks/01-title-and-levels.webp'
import hbPlace from '@/assets/games/hiddenblocks/02-place-pieces.webp'
import hbTopView from '@/assets/games/hiddenblocks/03-top-view-and-hints.webp'
import dhaaraIcon from '@/assets/dhaara-icon.webp'
import dhFeature from '@/assets/games/dhaara/01-feature.webp'
import dhBeforeScoopSell from '@/assets/games/dhaara/02-before-scoop-sell.webp'
import dhShopRakeHeal from '@/assets/games/dhaara/03-shop-rake-heal.webp'
import dhPeopleLife from '@/assets/games/dhaara/04-people-life.webp'
import zeroBrakeIcon from '@/assets/zerobrake-icon.webp'
import zbCloseCall from '@/assets/games/zerobrake/01-close-call.webp'
import zbRidgeRoad from '@/assets/games/zerobrake/02-ridge-road.webp'
import zbForest from '@/assets/games/zerobrake/03-forest.webp'
import zbNightCity from '@/assets/games/zerobrake/04-night-city.webp'
import zbRushHour from '@/assets/games/zerobrake/05-rush-hour.webp'
import zbSuburbs from '@/assets/games/zerobrake/06-suburbs.webp'
import zbDocksideNight from '@/assets/games/zerobrake/07-dockside-night.webp'
import zbGaragePaint from '@/assets/games/zerobrake/08-garage-paint.webp'
import tinytrialsIcon from '@/assets/tinytrials-thumb.png'
import infiniteTicTacToeIcon from '@/assets/infinitetictactoe-icon.webp'
import polyArtBowlingIcon from '@/assets/polyartbowling-icon.webp'

export interface GameInfo {
  id: string
  name: string
  tagline: string
  platform: 'Android' | 'iOS' | 'Android & iOS'
  icon: string
  status: 'upcoming' | 'released'
  /** Play Store listing - omitted for games not live yet. */
  storeUrl?: string
  /** Shown as the wide spotlight at the top of the games section (screenshot
   *  carousel + details) instead of a shelf card. Needs screenshots. */
  featured?: boolean
  subtitle?: string
  description?: string
  /** Short headline numbers shown as a stat row under the description. */
  stats?: { value: string; label: string }[]
  highlights?: string[]
  /** 1280px-wide WebP exports of the store screenshots. */
  screenshots?: Screenshot[]
}

/** The games on the home page. Order here is deliberate, not alphabetical or
 *  by release date: Hidden Blocks, Dhaara and Zero Brake (the newest releases)
 *  are featured (the spotlights above the shelf), then Tiny Trials leads the
 *  shelf as the current flagship, then the two older live games follow. */
export const games: GameInfo[] = [
  {
    id: 'hiddenblocks',
    name: 'Hidden Blocks',
    tagline:
      'A calm black-and-white block puzzle: drag, rotate and snap wooden blocks into the tray until the board matches the hidden pattern.',
    platform: 'Android',
    icon: hiddenBlocksIcon,
    status: 'released',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.furryfangstudios.HiddenBlocks',
    featured: true,
    subtitle: 'Find the hidden shape.',
    description:
      'Every level gives you a clean geometric target pattern and a set of matte black and ivory wooden blocks. Drag, rotate and snap every piece into the wooden tray until the board matches the hidden pattern, with no overlaps and no guesswork, just satisfying "aha!" moments. Easy to learn in seconds, surprisingly tricky to master.',
    stats: [
      { value: '118', label: 'Handcrafted puzzles' },
      { value: '100%', label: 'Offline' },
    ],
    highlights: [
      'Levels build smoothly from quick warm-ups to real head-scratchers',
      'Warm wooden trays, crisp 3D matte blocks and smooth snapping',
      'No timers, no move limits, no pressure: play at your own pace',
      'Hints for when a layout has you stuck',
      'Tutorial and language options',
      'Plays fully offline',
    ],
    screenshots: [
      { src: hbTitle, alt: 'Hidden Blocks: the title screen with 118 levels, and a level with the wooden tray ready' },
      { src: hbPlace, alt: 'Rotating and stacking 3D blocks into the wooden tray to match the target pattern' },
      { src: hbTopView, alt: 'Only the top view counts: the target pattern and the pieces in the tray' },
    ],
  },
  {
    id: 'dhaara',
    name: 'Dhaara',
    tagline:
      'A satisfying river-cleaning game: scoop up the trash, upgrade your tools and bring a dead river back to life.',
    platform: 'Android',
    icon: dhaaraIcon,
    status: 'released',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.furryfangstudios.dhaara',
    featured: true,
    subtitle: 'One boy, one net, one river.',
    description:
      'A river in India has stopped: black, still and buried in plastic. Wade in with a net and scoop it out, piece by piece. Sell the trash at the scrap dealer\'s shack, buy a bigger net, a rake, a magnet and a suction pipe, and a cleanup that looks impossible at the start becomes easy. As you clean, the water turns blue and flows again, the banks grow green, and birds, fish and people come home.',
    stats: [
      { value: '16,000+', label: 'Pieces of trash' },
      { value: '18', label: 'Upgrades' },
      { value: '1', label: 'River to heal' },
    ],
    highlights: [
      'Every piece of trash is picked up by you, and every one changes the river',
      'Tools from a small net to a magnet and a suction pipe',
      'Water, banks, trees, birds, fish and people come back as you clean',
      'One-thumb controls, played upright',
      'An original score of tanpura, bansuri and santoor',
      'No timers, no energy, plays offline',
    ],
    screenshots: [
      { src: dhFeature, alt: 'Dhaara: the river, half buried in trash and half clean and blue' },
      { src: dhBeforeScoopSell, alt: 'Before and after, scooping trash with the net, and selling at the scrap dealer' },
      { src: dhShopRakeHeal, alt: 'The shop, raking up trash, and the banks turning green' },
      { src: dhPeopleLife, alt: 'People back on the banks, and the restored river full of life' },
    ],
  },
  {
    id: 'zerobrake',
    name: 'Zero Brake',
    tagline:
      'Weave through rush-hour traffic at full speed. Close calls build your combo - one touch of another car ends the run.',
    platform: 'Android',
    icon: zeroBrakeIcon,
    status: 'released',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.furryfangstudios.zerobrake',
    featured: true,
    subtitle: 'No hesitation. No brakes.',
    description:
      'A high-speed highway cut-up through a low-poly city. Thread the gaps between cars in two-minute runs: every overtake, near miss and close call feeds your combo, and one crash ends the run. Spend what you earn in the garage on paint, liveries, underglow and performance upgrades.',
    stats: [
      { value: '2:00', label: 'Timed runs' },
      { value: '7', label: 'Districts' },
      { value: '8', label: 'Liveries' },
    ],
    highlights: [
      'Tilt steering, touch buttons or a gamepad',
      'Overtakes, near misses and close calls chain into a combo',
      'Garage: every colour, eight liveries, underglow and four upgrades',
      'Three new daily challenges every day',
      'Day and night, fog, and seven radio stations',
      'Plays fully offline',
    ],
    screenshots: [
      { src: zbCloseCall, alt: 'Threading a close call between two cars on the elevated expressway' },
      { src: zbRidgeRoad, alt: 'Ridge Road curving along the hillside above the forest' },
      { src: zbForest, alt: 'Pine Forest Road winding through the trees' },
      { src: zbNightCity, alt: 'A night run downtown with neon underglow' },
      { src: zbRushHour, alt: 'Rush-hour traffic on the four-lane South Highway' },
      { src: zbSuburbs, alt: 'Cruising through Maple Suburbs' },
      { src: zbDocksideNight, alt: 'Dockside Industrial at night with orange underglow' },
      { src: zbGaragePaint, alt: 'Garage paint shop: liveries and every colour of the car' },
    ],
  },
  {
    id: 'tinytrials',
    name: 'Tiny Trials',
    tagline:
      'Pass-and-play party games for two to six players. Quick rounds, simple rules, one phone.',
    platform: 'Android',
    icon: tinytrialsIcon,
    status: 'released',
    storeUrl:
      'https://play.google.com/store/apps/details?id=com.furryfangstudios.tinytrials',
  },
  {
    id: 'infinitetictactoe',
    name: 'Infinite Tic Tac Toe',
    tagline:
      'The classic game with a twist - only three marks stay on the board, so the oldest one vanishes the moment a fourth goes down.',
    platform: 'Android',
    icon: infiniteTicTacToeIcon,
    status: 'released',
    storeUrl:
      'https://play.google.com/store/apps/details?id=com.TwoDudesStudios.InfiniteTicTacToe',
  },
  {
    id: 'polyartbowling',
    name: 'PolyArt Bowling',
    tagline:
      'Knock down block towers to reveal low-poly art, one frame at a time.',
    platform: 'Android',
    icon: polyArtBowlingIcon,
    status: 'released',
    storeUrl:
      'https://play.google.com/store/apps/details?id=com.TwoDudesStudio.PolyArtBowling',
  },
]
