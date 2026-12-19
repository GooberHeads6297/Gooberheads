import allTheThingsArmor from '../scene/Assets/ATT-armor.png'
import allTheThingsOres from '../scene/Assets/ATT-ores.png'
import allTheThingsRecipe from '../scene/Assets/ATT-recipe.png'
import allTheThingsWrench from '../scene/Assets/ATT-wrench.png'
import doomGif from '../scene/Assets/dooming1.gif'
import gooberDesktop from '../scene/Assets/GooberOS-Desktop.png'
import lightningBedrock from '../scene/Assets/LghtngMgrBed.png'
import lightningJava from '../scene/Assets/LghtngMgr.png'
import madnessGif from '../scene/Assets/MadnessReload.gif'
import controllerGif from '../scene/Assets/UniversalController.gif'

export type ProjectLink = {
  href: string
  label: string
}

export type Project = {
  id: string
  name: string
  caption: string
  media: string[]
  links: ProjectLink[]
  terminal?: boolean
}

export const projects: Project[] = [
  {
    id: 'gooberos',
    name: 'GooberOS',
    caption:
      'GooberOS: A small desktop operating system for x86-64 PCs, with its own shell, apps, installer, and GooberC.',
    media: [gooberDesktop],
    links: [
      { href: 'https://gooberheads6297.github.io/GooberOS/', label: 'project page' },
      { href: 'https://github.com/GooberHeads6297/GooberOS', label: 'source' },
    ],
  },
  {
    id: 'universal-controller',
    name: 'Universal Controller',
    caption:
      'Universal Controller: A simple universal controller mod for minecraft with interactive keybinds and accessibility configuration.',
    media: [controllerGif],
    links: [{ href: 'https://modrinth.com/mod/universal-controller', label: 'modrinth' }],
  },
  {
    id: 'all-the-things',
    name: 'AllTheThingsMod',
    caption:
      'AllTheThingsMod: A Minecraft Forge mod that adds extra armor sets, tools, ores, recipes, and wrench repairs.',
    media: [allTheThingsArmor, allTheThingsOres, allTheThingsWrench, allTheThingsRecipe],
    links: [
      {
        href: 'https://github.com/GooberHeads6297/AllTheThingsMod-Minecraft-Forge-1.18.2-',
        label: 'source',
      },
    ],
  },
  {
    id: 'mir-wasm',
    name: 'Madness Interactive Reloaded',
    caption:
      'Madness Interactive Reloaded: A browser port of the moddable Madness Combat game from studio-minus, built as WebAssembly.',
    media: [madnessGif],
    links: [
      {
        href: 'https://github.com/GooberHeads6297/madness-interactive-reloaded-Web-Assembly',
        label: 'source',
      },
    ],
  },
  {
    id: 'chromiumos-nvidia',
    name: 'ChromiumOS NVIDIA cross',
    caption:
      'ChromiumOS NVIDIA cross: Automation for building ChromiumOS with NVIDIA RTX support.',
    media: [],
    terminal: true,
    links: [
      { href: 'https://github.com/GooberHeads6297/ChromiumOS-NVIDIA-cross', label: 'source' },
    ],
  },
  {
    id: 'lightning-manager',
    name: 'Lightning Manager',
    caption:
      'Lightning Manager: A lightweight minecraft offline compatible mod client for Bedrock and Java titles written in Rust.',
    media: [lightningJava, lightningBedrock],
    links: [{ href: 'https://github.com/GooberHeads6297/Lightning-Manager', label: 'source' }],
  },
  {
    id: 'doom-offline',
    name: 'Doom shareware offline HTML',
    caption:
      'Doom shareware offline HTML: The shareware version of Doom, packed with js-dos into one HTML file that runs offline.',
    media: [doomGif],
    links: [
      { href: 'https://gooberheads6297.github.io/Doom-Shareware-offline-html/index.html', label: 'play page' },
      { href: 'https://github.com/GooberHeads6297/Doom-Shareware-offline-html', label: 'source' },
    ],
  },
]
