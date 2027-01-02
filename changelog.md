# ArcherOS changelog

Every change to the system, the launcher, the ArcherOS Flasher and arch-r.io,
newest first. The site shows it at https://arch-r.io/changelog/.

<!--
Format, checked by `npm run changelog:check` and by the site build:

  ## <label> (<YYYY-MM-DD>)
  > **<title>** <sentence>
  - [<tag>] <text>;

label: v3.0.1      a release with images
       20261111.1  a console update (Settings › System › Updates), the id the
                   update's changelog.txt starts with
       site        changes to arch-r.io only, on a day with no console update
tag:   system, launcher, web, flasher

The "> **<title>** <sentence>" line is optional: the block's highlight, at
most one, right under its heading. The page shows it first and sets the
block apart; keep it for the update people should not miss. Title up to 40
characters, one sentence up to 180, no "*".

Newest block first; dates never go up further down. Add entries with
`node scripts/changelog.mjs add <tag> "<text>" --block <label>`, and the
highlight with `--highlight "<title>" "<sentence>"` (with or without an
entry in the same command).
-->

## 20261228.152 (2027-01-02)
- [system] Real sleep: a console that does not wake up from it twice in a row goes back to the alternative sleep by itself, with a notice; it can be switched on again in Settings › Battery;
- [system] fix, on the RK3562, ports that bring an old libjpeg of their own, such as Morrowind, stopping with a library error as they open;
- [flasher] on Windows, say when the ransomware protection (Controlled folder access) blocked the write, and how to allow the flasher (1.7.5);

## 20261228.150 (2027-01-02)
- [system] ports: the notice that says to hold SELECT + START to leave now comes back if the two are tapped again, and not only the first time;

## 20261228.148 (2027-01-02)
- [system] fix: no game opened until the next start if the system's log folder was deleted with the console on;
- [system] fix: after an update, RetroArch games could fail to open until the next start if the system's temporary folder had been deleted;

## 20261228.146 (2027-01-02)
- [system] fix the screen freezing after closing some ports with their own shortcut, such as Switchfin;
- [system] fix the console staying in performance mode, and being reported as turned off during a game, after such a port;

## 20261228.144 (2027-01-02)
- [system] fix black screen in the compatibility mode in ports that use PortMaster's Weston, such as Switchfin, which also kept other ports from opening until the next start;
- [system] fix some GTK ports that closed at the start because the system did not recognize picture files;

## 20261228.142 (2027-01-02)
- [launcher] fix a background picture that some themes loaded over and over with the screen still, using the processor and growing the launcher's memory;

## 20261228.140 (2027-01-02)
- [launcher] new feature: install themes, modules and boot screens without internet, by copying the file to the themes, modules or bootscreens folder of the games card;
- [launcher] new feature: a notice says when there is something new to install on the games card;
- [web] themes and modules pages have a download button with the file for the card;

## 20261228.138 (2027-01-02)
- [system] new feature: Saturn games can start with the BIOS, in Settings › Games › Start with the BIOS, for the systems whose emulator offers it;
- [system] update YabaSanshiro to 1.6.5 (Saturn);
- [launcher] fix trying boot screens one after another leaving a little video memory in use each time;

## 20261228.136 (2027-01-01)
- [system] new feature: boot screens, the console plays the animation you chose while it starts;
- [launcher] new feature: Settings › Appearance › Boot screen, a store of animations to install, test and use, plus your own files from the `bootscreens` folder of the games card;
- [launcher] fix the stores of themes, modules and boot screens taking up to two hours to show a new version; now it takes minutes;
- [launcher] fix pressing B just as a theme finished installing: the next theme of the store opened with an error;
- [system] fix 32-bit ports that use the Debian libraries (Oceanhorn) not finding the Panfrost video driver;
- [flasher] fix, on Windows, a card mounted without a drive letter stopping the write with "device_busy" (1.7.4);
- [flasher] fix R36 Ultra and XiFan XF35H cards written on Windows: the boot file had line endings the console's bootloader does not read; write the card again if yours does not start (1.7.4);
- [web] new feature: boot screen showcase at https://arch-r.io/boot-screens, with every screen animated, votes and how to make your own;

## 20261228.134 (2027-01-01)
- [system] fix a port that stops the launcher to free memory (Need for Speed Most Wanted): it no longer closes itself and leaves a black screen;
- [system] fix ports that start gptokeyb2 by themselves (Carrion): the buttons and the exit shortcut work in them;
- [web] new feature: module showcase at https://arch-r.io/modules, with what each module can access, votes and how to make your own;
- [web] the site menus are grouped: Install, Docs, Customize, News and Community, each one opening under its own name;

## 20261228.132 (2027-01-01)
- [system] new feature: on the RK3326, a console whose kernel crashes again and again gets its CPU limited to 1296 MHz, with a notice on the screen; the Performance and chip module undoes it;
- [system] fix a disc list (.m3u) made on another system: its discs are looked for on this card, and a missing disc is named on the screen;

## 20261228.130 (2027-01-01)
- [system] fix: on cards that read fast, a game that loads fast is no longer closed for lack of memory with most of the swap free;

## 20261228.128 (2027-01-01)
- [system] fix: after a port that takes the screen, the launcher could stop answering the buttons until a volume key was pressed;
- [system] new feature: a game that closes at once because its system's BIOS is missing now says which file to copy;
- [system] fix: QuickNES is no longer offered for the Famicom Disk System, which it does not run;

## 20261228.126 (2027-01-01)
- [system] fix: after a port that draws by itself was closed by force (out of memory, or the exit buttons), the screen could stay black until a restart; it now comes back at once;

## 20261228.124 (2027-01-01)
- [launcher] new feature: screen refresh rate, in Settings › Sound and screen and in each game's menu, on screens with more than one (R36S clones among them); the screen goes back by itself in 10 seconds if you do not keep the new rate;
- [launcher] new feature: modules can read the screen's refresh rates and ask to change them, with a permission of its own;
- [system] a short SELECT + START in a port says to hold them to leave it;
- [system] FN also closes an open tool, such as PortMaster or the file manager; while it installs or writes files it stays open;

## 20261228.122 (2027-01-01)
- [system] fix: an update started while a new one was being published stopped with "signature is invalid"; it now waits and tries again by itself;

## 20261228.120 (2027-01-01)
- [launcher] fix: when the screen takes long to come up, the console no longer swaps the launcher you chose (full or minimal);

## 20261228.118 (2027-01-01)
- [system] fix: PortMaster can now be closed with SELECT + START while it is still loading;

## 20261228.116 (2027-01-01)
- [system] fix: after a reset right after turning on, the console could start on a black screen, without the launcher;

## 20261228.114 (2027-01-01)
- [launcher] fix: without a Wi-Fi adapter, the Network page repeated the error at every search;
- [launcher] fix: the "no state saved" notice in a port names the buttons that close it: SELECT + START held for 3 seconds;

## 20261228.112 (2027-01-01)
- [system] fix the USB setting "Windows 10 compatibility", which never turned on;
- [system] fix internet from the PC over USB staying on a 169.254 address: the console keeps asking until the PC shares its connection;
- [system] file transfer and network over USB are now separate devices to the PC, so Windows does not reuse the driver of the other one;
- [system] fix Wi-Fi that could not be switched off on a console with no Wi-Fi adapter;
- [web] new: a file that repairs the package key from the Ports menu, for consoles whose updates stop with "package key could not be loaded" (arch-r.io/docs/update/);

## 20261228.110 (2027-01-01)
- [system] pressing the power button twice, or a button that bounces, no longer leaves the screen black when the console wakes, and it wakes faster;
- [system] new feature: hold SELECT + START for 3 seconds to close a port, with no need for L1;
- [system] L1 + SELECT + START closes a port on the first try again;

## 20261228.108 (2027-01-01)
- [system] a library damaged on the card that makes the launcher crash at start is now found and its package installed again on its own, when there is network;

## 20261228.106 (2027-01-01)
- [system] fix the M8C tool staying open with no way out when no Dirtywave M8 is connected: it goes back to the menu with a notice (from the first start after the update);

## 20261228.104 (2027-01-01)
- [system] fix PSP games (PPSSPP and Archer-3000) not closing with Select+Start more than 5 minutes after the last save: a question opened instead and pressing the pair again did nothing;

## 20261228.102 (2027-01-01)
- [system] an update that stops halfway because a package was read wrong from the card now gets that package again and finishes at once, instead of waiting for the repair at the next start;

## 20261228.100 (2027-01-01)
- [system] with Panfrost, a port that always picks the LibMali driver gets the open driver instead of stopping at the start with "Could not get EGL display" (reported in Need for Speed: Most Wanted);
- [system] with LibMali, a 32-bit port that loads the GPU driver directly gets its Wayland display too;

## 20261228.98 (2027-01-01)
- [system] with Panfrost, a 64-bit port that runs in the compatibility mode can open its window instead of stopping at the start with "Could not get EGL display" (reported in Grand Theft Auto Vice City, Vampire Survivors and Cuphead);

## 20261228.96 (2027-01-01)
- [system] with LibMali, a port that loads the GPU driver directly gets its Wayland display instead of stopping at the start with "Could not get EGL display" (seen in The Wind Waker and Mario Kart Wii ports);

## 20261228.94 (2027-01-01)
- [system] fix ports that stop the game menu to free memory (Need for Speed: Most Wanted among them) closing themselves and leaving a black screen until the console was reset;

## 20261228.92 (2027-01-01)
- [system] fix the sound library (SDL2) writing to memory it had already given back when a program turns its sound off, which could close the launcher, a game or a port by itself;
- [system] updates that replace SDL2 together with the 32-bit libraries keep the right SDL2 in use without a restart;

## 20261228.90 (2027-01-01)
- [system] ports that need the video filters of FFmpeg 4 (libavfilter.so.7), such as wiliwili, find them in the system;

## 20261228.88 (2027-01-01)
- [system] PlayStation: PCSX ReARMed updated to its December 2026 version, with faster fast-forward and newer fixes to the recompiler, CD-ROM and save states;

## 20261228.86 (2026-12-31)
- [system] fix sound in ports that run in the Debian compatibility mode: GTA 3 and Vice City no longer close by themselves;
- [system] RK3562: fix ports that need Mono (Stardew Valley) on a system where PortMaster was never opened, and ports on the second card that could not find PortMaster;
- [web] the overlay generator says that the R36H (HL-R36H-V21) needs the Clone image; with the Original image the buttons do not work;

## 20261228.84 (2026-12-31)
> **Our own emulators by default** N64 opens in Archer Ultra 64, PSP in Archer-3000 and Dreamcast in ArcherFly, all in Vulkan and with the saves you already had.
- [system] new feature: Archer Ultra 64, our Nintendo 64 emulator, in Vulkan, is the new default for N64: Wave Race 64 goes from 45% to 97% of full speed on the RK3326. It starts from the save you had in Mupen64Plus; a game it cannot run reopens in Mupen64Plus by itself, with the newest save;
- [system] Archer-3000 is the default for PSP and ArcherFly for Dreamcast, Naomi and Atomiswave. PPSSPP, Flycast and Mupen64Plus stay installed, and an emulator you picked yourself stays picked;
- [system] Archer-3000 uses the same saves and states as PPSSPP; the ones made in its beta move over by themselves;
- [system] ArcherFly: a Dreamcast game with no memory card of its own starts from the card RetroArch's Flycast used, with the saves it had there;
- [system] fix PSP saves that were left out of Sync saves;
- [launcher] the N64 save converter also takes Archer Ultra 64 saves;
- [web] new posts: Archer Ultra 64, with its measurements, and the browser panel, with pictures; the docs name the new default emulators;

## 20261228.83 (2026-12-31)
> **Our own emulators by default** N64 opens in Archer Ultra 64, PSP in Archer-3000 and Dreamcast in ArcherFly, all in Vulkan and with the saves you already had.
- [system] new feature: Archer Ultra 64, our Nintendo 64 emulator, in Vulkan, is the new default for N64: Wave Race 64 goes from 45% to 97% of full speed on the RK3326. It starts from the save you had in Mupen64Plus; a game it cannot run reopens in Mupen64Plus by itself, with the newest save;
- [system] Archer-3000 is the default for PSP and ArcherFly for Dreamcast, Naomi and Atomiswave. PPSSPP, Flycast and Mupen64Plus stay installed, and an emulator you picked yourself stays picked;
- [system] Archer-3000 uses the same saves and states as PPSSPP; the ones made in its beta move over by themselves;
- [system] ArcherFly: a Dreamcast game with no memory card of its own starts from the card RetroArch's Flycast used, with the saves it had there;
- [system] fix PSP saves that were left out of Sync saves;
- [launcher] the N64 save converter also takes Archer Ultra 64 saves;

## 20261228.82 (2026-12-31)
- [system] new feature: Vulkan for 32-bit programs and ports on the RK3562 (RG43V PRO, RG52 MINI);
- [system] a port that fails right away in the Debian mode goes back to the normal system by itself;
- [system] fix 32-bit ports (Demon's Souls and other PS Vita ports) that stopped opening after the system had sent them to the Debian mode;
- [system] 32-bit programs run in the Debian compatibility mode, with the system's own libraries;
- [system] ports in the Debian compatibility mode use the system's Vulkan driver, 64-bit and 32-bit (before, they found no Vulkan at all);
- [launcher] fix the memory that grew by about 0.4 MB every minute with the console left on the clock screen (Idle screen), up to some tens of MB;

## 20261228.81 (2026-12-31)
- [system] a port that fails right away in the Debian mode goes back to the normal system by itself;
- [system] fix 32-bit ports (Demon's Souls and other PS Vita ports) that stopped opening after the system had sent them to the Debian mode;
- [system] 32-bit programs run in the Debian compatibility mode, with the system's own libraries;
- [system] ports in the Debian compatibility mode use the system's Vulkan driver, 64-bit and 32-bit (before, they found no Vulkan at all);
- [launcher] fix the memory that grew by about 0.4 MB every minute with the console left on the clock screen (Idle screen), up to some tens of MB;

## 20261228.80 (2026-12-31)
> **Your console in a browser** Send games, watch the screen, see how long you played and save and close the game from a computer or phone on your network.
- [system] new feature: the browser panel. Switch it on in Settings > Network > Browser panel and open the address it shows on a computer or phone in the same network: send games, BIOS and saves, see the console's screen, save and close the game, see how long you played, download a report. It takes the place of the simple HTTP server and keeps that switch as you left it (RK3562);
- [launcher] new feature: games sent, renamed, moved or deleted in the browser panel show up in the list by themselves (RK3562);
- [launcher] fix the times played, which stayed at 1 however often a game was opened; the time played is now counted as well (RK3562);
- [launcher] fix changing only the capital letters of a file name in Files on FAT and exFAT cards, which did nothing (RK3562);

## 20261228.79 (2026-12-31)
> **Your console in a browser** Send games, watch the screen, see how long you played and save and close the game from a computer or phone on your network.
- [system] new feature: the browser panel. Switch it on in Settings > Network > Browser panel and open the address it shows on a computer or phone in the same network: send games, BIOS and saves, see the console's screen, save and close the game, see how long you played, download a report. It takes the place of the simple HTTP server and keeps that switch as you left it;
- [launcher] new feature: games sent, renamed, moved or deleted in the browser panel show up in the list by themselves;
- [launcher] fix the times played, which stayed at 1 however often a game was opened; the time played is now counted as well;
- [launcher] fix changing only the capital letters of a file name in Files on FAT and exFAT cards, which did nothing;

## 20261228.78 (2026-12-31)
- [system] SELECT + START alone closes an app opened from the launcher (ScummVM or PPSSPP in Modules, Archer Player, the file managers); games and ports still ask for L1 too (RK3562);

## 20261228.77 (2026-12-31)
- [system] SELECT + START alone closes an app opened from the launcher (ScummVM or PPSSPP in Modules, Archer Player, the file managers); games and ports still ask for L1 too;

## 20261228.76 (2026-12-31)
- [launcher] fix: L1 and R1 change the list on Recent and Favorites opened from the Start Menu (RK3562);
- [system] fix: DraStic keeps the 3D options saved in its own menu, unless the launcher sets them (RK3562);

## 20261228.75 (2026-12-31)
- [launcher] fix: L1 and R1 change the list on Recent and Favorites opened from the Start Menu;
- [system] fix: PPSSPP and Archer-3000 menus fit the 640x480 screen;
- [system] fix: settings saved in DraStic and in the standalone N64 emulator stay after a restart (RGB10X, RGB10 and ODROID-GO Advance Black Edition profiles);
- [system] fix: DraStic keeps the 3D options saved in its own menu, unless the launcher sets them;

## 20261228.74 (2026-12-31)
- [launcher] new feature: Performance and chip module 0.5.0 (Store): RAM speed (450 to 786 MHz) and a CPU undervolt tested one step at a time, both changed at once and undone on their own after a hang (R36S family); on the RK3562 it shows the RAM's real speed (RK3562);
- [system] fix: turned on with POWER from the eMMC loader's charging screen, the console starts the system instead of going off again (RK3562);
- [launcher] fix: a launcher that cannot load no longer alternates with the Classic one: the session stays on the one that works (RK3562);
- [system] new feature: the launcher's themes folder shows up as roms/themes, so themes can be copied where the games are (RK3562);
- [system] fix: ports in compatibility mode reach PipeWire (OpenAL sound) and systemctl (RK3562);

## 20261228.73 (2026-12-31)
- [launcher] new feature: Performance and chip module 0.5.0 (Store): RAM speed (450 to 786 MHz) and a CPU undervolt tested one step at a time, both changed at once and undone on their own after a hang (R36S family); on the RK3562 it shows the RAM's real speed;
- [system] kernel: RAM levels at 450 and 786 MHz, and CPU voltages changed without a restart;
- [launcher] fix: a launcher that cannot load no longer alternates with the Classic one: the session stays on the one that works;
- [system] new feature: the launcher's themes folder shows up as roms/themes, so themes can be copied where the games are;
- [system] fix: ports in compatibility mode reach PipeWire (OpenAL sound) and systemctl;

## 20261228.72 (2026-12-31)
- [system] USB file transfer (MTP) moves 32 KB at a time instead of 8 KB (RK3562);

## 20261228.71 (2026-12-31)
- [system] USB file transfer (MTP) moves 32 KB at a time instead of 8 KB;

## 20261228.70 (2026-12-31)
- [system] fix: 32-bit libretro cores and ports built with an executable stack load again, as before glibc 2.41 (RK3562);

## 20261228.69 (2026-12-31)
- [system] fix: 32-bit libretro cores and ports built with an executable stack load again (PlayStation pcsx_rearmed32, gpsp), as before glibc 2.41;

## 20261228.68 (2026-12-31)
- [system] fix: SDL opens an OpenGL ES window when a port loads the Mali driver directly (RK3562);

## 20261228.67 (2026-12-31)
- [system] fix: SDL opens an OpenGL ES window when a port loads the Mali driver directly (Resident Evil 4 and Devil May Cry 4, iOS ports);

## 20261228.66 (2026-12-31)
- [system] fix: 32-bit Vulkan programs find a driver under panfrost (RK3562);

## 20261228.65 (2026-12-31)
- [system] fix: 32-bit Vulkan programs find a driver under panfrost (Vita ports such as Demon's Souls and God of War Collection);

## 20261228.64 (2026-12-31)
- [system] ports the compatibility mode had taken for a missing library try native again (RK3562);

## 20261228.63 (2026-12-31)
- [system] ports the compatibility mode had taken for a missing library try native again, now that the system has Debian 13's libraries and glibc 2.41;

## 20261228.62 (2026-12-31)
- [system] glibc 2.41 (64 and 32-bit): programs built on Debian 13 run natively (RK3562);

## 20261228.61 (2026-12-31)
- [system] glibc 2.41 (64 and 32-bit): programs built on Debian 13 run natively;

## 20261228.60 (2026-12-31)
- [system] libinput 1.28.1: the newer version programs built on Debian 13 ask for (RK3562);

## 20261228.59 (2026-12-31)
- [system] libinput 1.28.1: the newer version programs built on Debian 13 ask for;

## 20261228.58 (2026-12-31)
- [system] OpenSSL 3.5.10 (64 and 32-bit): the newer version programs built on Debian 13 ask for (RK3562);

## 20261228.57 (2026-12-31)
- [system] OpenSSL 3.5.10 (64 and 32-bit): the newer version programs built on Debian 13 ask for;

## 20261228.56 (2026-12-30)
- [system] util-linux 2.41.6 for 32-bit programs too (RK3562);

## 20261228.55 (2026-12-30)
- [system] util-linux 2.41.6 for 32-bit programs too;

## 20261228.54 (2026-12-30)
- [system] util-linux 2.41.6 and talloc 2.6.0: the newer library versions that programs built on Debian 13 ask for (RK3562);

## 20261228.53 (2026-12-30)
- [system] util-linux 2.41.6 and talloc 2.6.0: the newer library versions that programs built on Debian 13 ask for;

## 20261228.52 (2026-12-30)
- [system] new: the libraries a Debian 13 system has and ours lacked (649, 64 and 32-bit, from official Debian packages), so ports built on Debian find them (RK3562);

## 20261228.51 (2026-12-30)
- [system] new: the libraries a Debian 13 system has and ours lacked (645, 64 and 32-bit, from official Debian packages), so ports built on Debian find them;

## 20261228.50 (2026-12-30)
- [system] fix: ports that link libsamplerate (PS2Recomp) open: the library is now part of the system (RK3562);

## 20261228.49 (2026-12-30)
- [system] fix: ports that link libsamplerate (PS2Recomp) open: the library is now part of the system;
- [web] overlay generator: the Continuous DSI clock option names the R36S Clone V20-2552;

## 20261228.48 (2026-12-30)
- [system] fix: DuckStation (PlayStation) no longer shows its own update window over the game when the console is online (RK3562);

## 20261228.47 (2026-12-30)
- [system] fix: DuckStation (PlayStation) no longer shows its own update window over the game when the console is online;
- [web] new feature: overlay generator option "Continuous DSI clock" (CCK) for R36S Clone V20 screens with a duplicated or shifted picture (#136);

## 20261228.44 (2026-12-29)
- [system] fix: the battery no longer shows 0% when you turn on a console that was charged while off, and the learned capacity only takes believable values (RK3326);
- [system] fix: Eject only finishes once the pendrive or card is unmounted everywhere, so a FAT drive is no longer left dirty (RK3326);
- [flasher] fix: XiFan XF35H controls work on a freshly written card (rumble comes back with the first update; flasher 1.7.3);

## 20261228.43 (2026-12-29)
- [system] fix: Eject only finishes once the pendrive or card is unmounted everywhere, so a FAT drive is no longer left dirty (RK3562);
- [flasher] new feature: XiFan XF35H in the console list, written with its own device tree (flasher 1.7.2);

## 20261228.42 (2026-12-29)
- [launcher] fix: Storage and the START menu show a pendrive plugged in later or swapped for another; Eject only says it can be removed once the drive is really unmounted; the Updates card no longer reads "Unavailable" (0.21.26, RK3562);

## 20261228.41 (2026-12-29)
- [launcher] fix: Storage and the START menu show a pendrive plugged in later or swapped for another; Eject only says it can be removed once the drive is really unmounted; the Updates card no longer reads "Unavailable" (0.21.26);

## 20261228.39 (2026-12-29)
- [system] fix: RK3326 consoles no longer crash (kernel panic) when the processor wakes from its deepest sleep state; that state stays off, the lighter sleep stays (a little more battery use with the console idle);

## 20261228.38 (2026-12-29)
- [launcher] fix: the Classic launcher shows the update check and the download and install progress (0.21.25);

## 20261228.37 (2026-12-29)
- [launcher] fix: the Classic launcher shows the update check and the download and install progress (0.21.25);

## 20261228.36 (2026-12-29)
- [launcher] new feature: Eject for USB drives and the second card, in Settings › Storage and in the START menu while one is plugged in; it says what is still using it (0.21.24);
- [system] a USB drive plugged in at boot is no longer taken as the second card;

## 20261228.35 (2026-12-29)
- [launcher] new feature: Eject for USB drives and the second card, in Settings › Storage and in the START menu while one is plugged in; it says what is still using it (0.21.24);
- [system] a USB drive plugged in at boot is no longer taken as the second card;
- [web] launcher docs: Eject for USB drives and the second card;

## 20261228.34 (2026-12-29)
- [system] fix: the update number in Settings › System and the update notes stopped changing on some consoles; they now follow each update again;

## 20261228.33 (2026-12-29)
- [system] fix: the update number in Settings › System and the update notes stopped changing on some consoles; they now follow each update again;

## 20261228.32 (2026-12-29)
- [system] fix: the console no longer freezes when a USB device (often a Wi-Fi adapter) on the OTG port resets (kernel oops in the dwc2 USB driver);
- [system] fix: a Tenda/AIC8800 USB Wi-Fi adapter that resets or is unplugged no longer floods the screen and the log with 'urb fail' errors;
- [system] fix: gpsp (the Game Boy Advance core) updated to the current upstream version, with fixes to its ARM recompiler and to memory handling (it crashed in some games);
- [system] fix: Game Boy Advance and other 32-bit RetroArch cores no longer quit at once after a game that ran on Vulkan;
- [system] the abrupt-shutdown report names a game whose name never reached the card instead of an empty '(, )';

## 20261228.31 (2026-12-29)
- [launcher] the settings menus wrap around: down on the last row goes to the first, up on the first goes to the last (0.21.23);

## 20261228.30 (2026-12-29)
- [launcher] the settings menus wrap around: down on the last row goes to the first, up on the first goes to the last (0.21.23);

## 20261228.29 (2026-12-29)
- [system] the abrupt-shutdown report names a game whose name never reached the card instead of an empty '(, )';

## 20261228.28 (2026-12-29)
- [system] fix: gpsp (the Game Boy Advance core) updated to the current upstream version, with fixes to its ARM recompiler and to memory handling (it crashed in some games);
- [system] fix: Game Boy Advance and other 32-bit RetroArch cores no longer quit at once after a game that ran on Vulkan;

## 20261228.26 (2026-12-28)
- [system] diagnostic report on consoles without FN (the XiFan XF35H): hold L3 + R3 for 3 s;

## 20261228.25 (2026-12-28)
- [system] diagnostic report on consoles without FN (the XiFan XF35H): hold L3 + R3 for 3 s;
- [web] controls docs: the L3 + R3 report chord on consoles without FN;

## 20261228.24 (2026-12-28)
- [system] XiFan XF35H: L3 and R3 no longer swapped, and rumble works (the motor is on a GPIO, driven through pwm-gpio);

## 20261228.23 (2026-12-28)
- [system] fix: libretro cores mupen64plus, mupen64plus-next, parallel-n64, bsnes-mercury, atari800, hatari, scummvm and uae4arm now keep the floating-point registers when they switch threads (could corrupt maths inside the emulation);

## 20261228.22 (2026-12-28)
- [system] fix: libretro cores mupen64plus, mupen64plus-next, parallel-n64, bsnes-mercury, atari800, hatari, scummvm and uae4arm now keep the floating-point registers when they switch threads (could corrupt maths inside the emulation);

## 20261228.21 (2026-12-28)
- [system] ArcherFly (Dreamcast, Naomi, Atomiswave) and Archer-3000 (PSP) betas now on the RG43V PRO / RG52 MINI too, as options beside the default emulators;
- [web] modules docs: API 6, the module's own folder in ROMs;

## 20261228.20 (2026-12-28)
- [system] fast-forward counts apart in PPSSPP, Archer-3000, Flycast, ArcherFly, mupen64plus, melonDS, DSperate and mednafen too, so the CPU tuning does not learn from sped-up play;
- [system] PPSSPP and Archer-3000: hold Select + R2 for fast-forward (R2 alone still saves the state);
- [launcher] choice lists instead of left/right for GPU driver, sleep, sound output, CPU mode, language and time zone; restore game settings also clears folder overrides; ZX Spectrum model setting; modules can get their own folder in roms;

## 20261228.19 (2026-12-28)
- [system] fast-forward counts apart in PPSSPP, Archer-3000, Flycast, ArcherFly, mupen64plus, melonDS, DSperate and mednafen too, so the CPU tuning does not learn from sped-up play;
- [system] PPSSPP and Archer-3000: hold Select + R2 for fast-forward (R2 alone still saves the state);
- [launcher] choice lists instead of left/right for GPU driver, sleep, sound output, CPU mode, language and time zone; restore game settings also clears folder overrides; ZX Spectrum model setting; modules can get their own folder in roms;

## 20261228.18 (2026-12-28)
- [system] fix: RetroArch no longer crashes when the melonDS screen layout is changed in a game (it read a frame the core had already freed);
- [system] fix: the report of a boot that ended abruptly says which game was open;
- [system] fix: Soy Sauce: the joypad driver no longer locks up when a game starts the rumble;

## 20261228.17 (2026-12-28)
- [system] fix: RetroArch no longer crashes when the melonDS screen layout is changed in a game (it read a frame the core had already freed);
- [system] fix: the report of a boot that ended abruptly says which game was open;
- [system] fix: Soy Sauce: the joypad driver no longer locks up when a game starts the rumble;

## 20261228.16 (2026-12-28)
- [system] fix: OpenBOR games open (they showed the OpenBOR menu: its pak link failed on the exFAT roms partition); its settings and saves move to /storage/.config/openbor, and the backup keeps them;

## 20261228.15 (2026-12-28)
- [system] fix: OpenBOR games open (they showed the OpenBOR menu: its pak link failed on the exFAT roms partition); its settings and saves move to /storage/.config/openbor, and the backup keeps them;

## 20261228.14 (2026-12-28)
- [system] fix: the second card shows over USB (file transfer, MTP) as "Roms 2" next to Roms, when it is in the console as the USB connects;

## 20261228.13 (2026-12-28)
- [system] fix: the second card shows over USB (file transfer, MTP) as "Roms 2" next to Roms, when it is in the console as the USB connects;

## 20261228.12 (2026-12-28)
- [launcher] fix: Clássico notices go away on their own (they stayed until a button was pressed), and the idle screen shows the clock, date, battery and Wi-Fi instead of a dimmed menu (0.21.21);

## 20261228.11 (2026-12-28)
- [launcher] fix: Clássico notices go away on their own (they stayed until a button was pressed), and the idle screen shows the clock, date, battery and Wi-Fi instead of a dimmed menu (0.21.21);

## 20261228.10 (2026-12-28)
- [system] new feature: XiFan XF35H support, contributed by Rhada84 (PR #134): its own device tree (screen, swapped L3/R3, rumble, Wi-Fi, amplified audio), device settings and an "RGB Control" port for the stick LEDs; on the clone image pick it in extlinux/extlinux.conf;

## 20261228.9 (2026-12-28)
- [launcher] fix: Clássico writes 1-2 players in the plural, as the standard launcher does (0.21.20);
- [web] new post: Clássico, the text-only launcher;

## 20261228.8 (2026-12-28)
- [launcher] fix: Clássico writes 1-2 players in the plural, as the standard launcher does (0.21.20);

## 20261228.7 (2026-12-28)
- [launcher] new feature: Clássico: Carousel view for the systems screen and the games lists (Settings › System › Clássico), one item at a time with its neighbours at the sides, last played, play time and last save (0.21.19);

## 20261228.6 (2026-12-28)
- [launcher] new feature: Clássico: Carousel view for the systems screen and the games lists (Settings › System › Clássico), one item at a time with its neighbours at the sides, last played, play time and last save (0.21.19);
- [system] fix: R36S original image with a panel overlay: the device tree is pinned to the R36S one, so a board the stock bootloader sometimes misreads (ODROID-GO Super: rotated or black screen, other buttons) always boots right (#133);

## 20261228.5 (2026-12-28)
- [launcher] fix: Clássico shows every text formatted (some rows and panels showed raw keys such as settings.samba_at); System info titles, empty readings and the launcher version (now with its number) as in the full launcher (0.21.17);
- [system] new feature: Settings › Battery and power › Reset battery gauge, for a reading that went wrong after crashes: the RK817 gauge starts over as for a new battery (#132);

## 20261228.4 (2026-12-28)
- [launcher] fix: Clássico shows every text formatted (some rows and panels showed raw keys such as settings.samba_at); System info titles, empty readings and the launcher version (now with its number) as in the full launcher (0.21.17);
- [system] new feature: Settings › Battery and power › Reset battery gauge, for a reading that went wrong after crashes: the RK817 gauge starts over as for a new battery (#132);

## 20261228.3 (2026-12-28)
- [launcher] fix: Clássico: START opens the Start menu (it showed a "next version" notice); saves, captures, achievements, the game switcher and resume got their screens; the clock, Wi-Fi and battery sit evenly spaced on one line (0.21.14);

## 20261228.2 (2026-12-28)
- [launcher] fix: Clássico: START opens the Start menu (it showed a "next version" notice); saves, captures, achievements, the game switcher and resume got their screens; the clock, Wi-Fi and battery sit evenly spaced on one line (0.21.14);

## 20261228.1 (2026-12-28)
- [launcher] new feature: Clássico, a text-only launcher in four tones that uses about 12 MB of memory, with every system function; switch in Settings › System › Launcher type (new installs ask on first boot); L1/R1 act on release, so L1 + A only takes the screenshot (#131) (0.21.13);

## 20261228 (2026-12-28)
- [launcher] new feature: Clássico, a text-only launcher in four tones that uses about 12 MB of memory, with every system function; switch in Settings › System › Launcher type (new installs ask on first boot); L1/R1 act on release, so L1 + A only takes the screenshot (#131) (0.21.13);

## 20261227.22 (2026-12-27)
- [launcher] fix: Settings › Performance › Turbo shows only on devices whose kernel has the boost frequency; it did nothing on the RK3562 and on clones without it (0.21.3);

## 20261227.21 (2026-12-27)
- [launcher] fix: Settings › Performance › Turbo shows only on devices whose kernel has the boost frequency; it did nothing on the RK3562 and on clones without it (0.21.3);

## 20261227.20 (2026-12-27)
- [system] Ajuste automático de CPU: time spent in fast-forward (RetroArch) no longer counts when the module learns a game's CPU ceiling (launcher 0.21.2);

## 20261227.19 (2026-12-27)
- [system] Ajuste automático de CPU: time spent in fast-forward (RetroArch) no longer counts when the module learns a game's CPU ceiling (launcher 0.21.2);

## 20261227.18 (2026-12-27)
- [launcher] fix: Arquivos shows the second microSD card again (shortcut and storage row) (0.21.1);

## 20261227.17 (2026-12-27)
- [launcher] fix: Arquivos shows the second microSD card again (shortcut and storage row) (0.21.1);

## 20261227.16 (2026-12-27)
- [system] Archer-3000 (beta): faster texture lookups and Vulkan uploads, lighter JIT, vertex and sound work on the RK3326;
- [web] docs: hotkeys FN held 3 s and FN + Power, port compatibility, read-only ports, compat libraries, error reports, LibMali Next Vulkan, ArcherFly, Archer-3000 and N64 Vulkan, RK3562 GPU, 3DS, Naomi files;
- [web] the overlay generator recognizes the XiFan RF35H stock DTB and checks Invert headphone detection (HPi) alone, so its speaker and headphones both play (#128);

## 20261227.15 (2026-12-27)
- [system] ArcherFly (beta): much faster on the RK3326 (Crazy Taxi 2 at 640x480 goes from ~80% to 95-99% of full speed) and cooler, with less slowdown from heat;

## 20261227.14 (2026-12-27)
- [system] fix: ports that set XDG_RUNTIME_DIR=/tmp (LEGO Batman, PSPverse, Don't Starve, N.O.V.A. HD and others) no longer stop at 'wayland not available';

## 20261227.13 (2026-12-27)
- [system] fix: ports that set XDG_RUNTIME_DIR=/tmp (LEGO Batman, PSPverse, Don't Starve, N.O.V.A. HD and others) no longer stop at 'wayland not available';

## 20261227.12 (2026-12-27)
- [launcher] IPTV: providers' Xtream links (get.php with user and password) open through the panel, with live channels, movies and series by category; My lists can edit, rename and delete addresses (0.21.0);

## 20261227.11 (2026-12-27)
- [launcher] IPTV: providers' Xtream links (get.php with user and password) open through the panel, with live channels, movies and series by category; My lists can edit, rename and delete addresses (0.21.0);

## 20261227.10 (2026-12-27)
- [system] ArcherFly (beta): L1/R1 are the Dreamcast triggers on handhelds without analog triggers (accelerate and brake in Crazy Taxi), Naomi and Atomiswave games find their ROM and BIOS files in more places, and games run a little faster;

## 20261227.9 (2026-12-27)
- [system] fix: Render96ex can extract the game files again: the system now has the libraries its own compiler needs (libisl, libmpfr, libmpc) (RK3562);

## 20261227.8 (2026-12-27)
- [system] fix: Render96ex can extract the game files again: the system now has the libraries its own compiler needs (libisl, libmpfr, libmpc) (RK3326);

## 20261227.7 (2026-12-27)
- [system] new feature: hold FN alone for 3 seconds to close whatever is on screen (game, port or app) and bring the launcher back, for a black or frozen screen after a game exits (RK3562);

## 20261227.6 (2026-12-27)
- [system] new feature: hold FN alone for 3 seconds to close whatever is on screen (game, port or app) and bring the launcher back, for a black or frozen screen after a game exits (RK3326);

## 20261227.5 (2026-12-27)
- [launcher] fix: Nintendo 3DS games can be scraped (0.20.3) (#130);

## 20261227.4 (2026-12-27)
- [launcher] fix: Nintendo 3DS games can be scraped (0.20.3) (#130);

## 20261227.3 (2026-12-27)
- [system] new feature: N64 in Vulkan (beta) with the ParaLLEl-RDP video plugin, accurate graphics on the RK3326: pick "parallel (vulkan, beta)" in Y > Video plugin for N64; GLideN64 stays the default, and games open faster on their second start (shader cache);

## 20261227.2 (2026-12-27)
- [system] Vulkan games no longer wait for the GPU to finish each frame before going on: emulators limited by the GPU get faster and smoother (RK3562);

## 20261227.1 (2026-12-27)
- [system] Vulkan games no longer wait for the GPU to finish each frame before going on: emulators limited by the GPU get faster and smoother (ArcherFly in Crazy Taxi 2: 35 to 45 frames on screen per second), with no change where the GPU is not the limit;

## 20261227 (2026-12-27)
- [system] new feature: Archer-3000 (beta), the ArcherOS build of PPSSPP for the RK3326, with a faster JIT and Vulkan: pick it per system or game in Y > Emulator for PSP; PPSSPP stays the default, and Archer-3000 keeps its own settings and saves;

## 20261226.6 (2026-12-26)
- [system] fix: DuckStation (PlayStation) no longer crashes when you close a game from its menu, and saves its resume state again (RK3562);

## 20261226.5 (2026-12-26)
- [system] RK3562 (RG43V PRO, RG43H PRO, RG52 MINI): this update brings these consoles the fixes held since 20261222.5, listed below;
- [system] fix: a console that the charger had turned on no longer powers off by itself after a restart (after an update, for example);
- [launcher] new feature: Arquivos, a two-pane file manager with copy, move, trash, text editor and permissions (0.20.0);
- [launcher] new feature: restore a game's own settings from its menu; the USB cable function is chosen from a list (0.20.1);
- [launcher] fix: a system folder copied onto a second card shows up without restarting, and the launcher no longer closes after a port that removed its temporary folder (0.20.2);
- [system] fix: the GPU no longer stays at its top speed after a game, and games run on the performance CPU governor again (#113, #114, #124);
- [system] fix: an update that carries systemd no longer boots the console without its interface, and the launcher comes back after Desktop Mode (#119);
- [system] new feature: hold FN + Power for 3 seconds to power off safely, even from a game that hangs;
- [system] fix: Wi-Fi passwords with a backslash or starting with a space connect; a second card with its systems at the root lists its games;
- [system] fix: the screen colour curve (Picture settings) comes back after the interface restarts;
- [system] games and ports that move the mouse pointer now work on Wayland (SDL2, 64 and 32 bits); PortMaster ports built against fmt 10 open, and gl4es is used only without desktop OpenGL;
- [system] RetroArch 32-bit has the PipeWire audio driver (#126);
- [system] the BIOS page accepts a neogeo.zip with UniBIOS 4; a MAME core that refuses a ROM from another MAME version says so; the MangoHud notice is no longer cut off;
- [system] small fixes: no network forwarding, the RetroAchievements offline queue starts on a slow boot, the card journal is compressed, error reports keep a crash record cut by a reset and stop listing a port's own libraries as missing (#115, #117);

## 20261226.4 (2026-12-26)
- [system] fix: a console that the charger had turned on no longer powers off by itself after a restart (after an update, for example);

## 20261226.3 (2026-12-26)
- [system] fix: error reports of ports no longer list as missing the libraries a port ships in its own folders;

## 20261226.2 (2026-12-26)
- [system] new feature: ArcherFly (beta), the ArcherOS build of Flycast, faster on the RK3326 (93-97% of a Dreamcast's speed in our tests, Vulkan): pick it in Y > Emulator for Dreamcast, Naomi and Atomiswave; Flycast stays the default;

## 20261226.1 (2026-12-26)
- [system] fix: the error report keeps the readable start of a crash record that a sudden reset cut short;

## 20261226 (2026-12-26)
- [system] fix: the screen colour and brightness curve (Picture settings) comes back after the interface restarts, instead of staying off until the next boot;
- [web] new feature: theme showcase at arch-r.io/themes, with screenshots, the creator, GitHub stars, votes with the Colabore account, and how to make your own theme;
- [web] new feature: ArcherOS assistant on Telegram (@ArcherAssistente_bot), answers questions from the documentation and passes problem reports, with attachments, to the team;

## 20261225.3 (2026-12-25)
- [system] fix: a second card with its systems at the root and a leftover roms folder lists the games at the root;
- [launcher] fix: a system folder copied onto a second card already in the console shows up without restarting;
- [web] the overlay generator change for codec-gated clones (SRs) is undone: it left a board without sound; SRs works as before (#128);

## 20261225.2 (2026-12-25)
- [system] fix: Wi-Fi passwords with a backslash or starting with a space are saved the way the Wi-Fi service reads them, so those networks connect;

## 20261225.1 (2026-12-25)
- [system] kernel messages now carry their time since boot, so error reports of a freeze or restart show what ran just before it;

## 20261225 (2026-12-24)
- [system] RetroArch 32-bit (used by cores such as gpsp, pcsx_rearmed32 and desmume) now has the PipeWire audio driver, like the 64-bit one (#126);

## 20261224.4 (2026-12-24)
- [system] fix: games run on the performance CPU governor again; the "CPU mode" setting only applies outside games, as described (#124);
- [system] fix: a fast boot no longer leaves a false "previous boot hung" entry in the boot log, and an empty custom autostart folder is skipped (#125);

## 20261224.3 (2026-12-24)
- [system] fix: updates now install with the processor at its factory speed (1296 MHz), so consoles with a weaker chip no longer restart in the middle of an update and loop on "Repairing an interrupted update"; games keep their full speed;

## 20261224.2 (2026-12-24)
- [system] new feature: hold FN + Power for 3 seconds to power off safely, even from a game that hangs (the game is saved, the card is written and unmounted); a short press on Power still puts the console to sleep;

## 20261224.1 (2026-12-24)
- [system] fix: a burst of bad frames from the ZT9101 Wi-Fi (internal Wi-Fi of some R36S clones) no longer freezes and restarts the console;

## 20261224 (2026-12-24)
- [system] PortMaster ports built against fmt 10 open again, such as PvZ Portable (libfmt.so.10 now ships next to fmt 9);
- [system] fix: ports that run their script with set -u no longer log "PM_PIPE: unbound variable" (Portverse Hub);

## 20261223.3 (2026-12-23)
- [system] games and ports that move the mouse pointer themselves now work on Wayland, so the cursor follows in Morrowind (OpenMW) and others (SDL2, 64 and 32 bits);
- [system] ports that need desktop OpenGL use gl4es only when the system has none, for any GPU without Mesa (PortMaster);

## 20261223.2 (2026-12-23)
- [system] an update that carries systemd no longer boots the console without its interface;

## 20261223.1 (2026-12-23)
- [launcher] the USB cable function is now chosen from a list, so moving through it no longer switches functions on (0.20.1);
- [launcher] new feature: restore a game's own settings from its menu, for when a core option keeps the game from starting (0.20.1);
- [system] the BIOS page accepts any neogeo.zip that holds the files the core loads (MAME 0.189 set with UniBIOS 4);
- [system] a MAME core that refuses a ROM from another MAME version now says so and which version it takes;
- [system] fix the MangoHud notice being cut off, and no network forwarding (IPv6 router adverts on every link);

## 20261223 (2026-12-23)
- [launcher] new feature: Arquivos, a two-pane file manager with copy, move, trash, text editor and permissions, on by default (0.20.0);
- [system] fix the RetroAchievements offline queue failing to start on a slow boot;
- [web] new feature: Colabore, a place to post ideas, bugs and questions and vote on them, with login through GitHub, Discord or Google;
- [web] new page: terms of use;
- [web] fix a scrollbar showing under the Colabore tabs;
- [web] new feature: attach your console's original DTB to a Colabore bug, with the option to keep it in dtbvault;
- [web] new blog post: Colabore, how it works and how it helps;
- [web] new blog post: Files (Arquivos), the two-pane file manager, and how it keeps your files safe;

## 20261222.7 (2026-12-22)
- [launcher] fix the launcher closing after a port that removed its temporary folder (0.19.1);

## 20261222.6 (2026-12-22)
- [system] fix the CPU switching speed 60 times a second on an idle menu on the RK3326: ondemand samples every 20 ms, 154 PMIC interrupts a second instead of about 1100 (#113);
- [system] fix the GPU staying at its top speed after a game (#114);
- [system] the journal kept on the card is compressed (#115);
- [system] the MT7601U Wi-Fi guard only runs when that adapter is plugged in (#116);
- [system] small boot and packaging fixes: duplicate lines, boot errors from missing CD-ROM settings, second card mounted with noatime, 10 MB less in duplicated libraries (#117);
- [system] a stick pushed to the very edge is read again instead of being logged as an error 100 times a second (RK3326 joypad drivers, kernel 41) (#118);
- [system] the launcher comes back after Desktop Mode (#119);
- [web] new feature: blog at arch-r.io/blog, in English and Portuguese, with news about ArcherOS updates and new features;

## 20261222.5 (2026-12-22)
- [system] RetroArch updated to the 22/12 development code (after 1.22.2), with the upstream fixes for the crashes right after an achievement and while measuring OSD text; its new threaded audio pipeline stays off;

## 20261222.4 (2026-12-22)
- [system] PlayStation 2 (ARMSX2): with no PS2 BIOS in roms/bios the game no longer closes silently, a notice says what is missing (RG43V PRO, RG52 MINI);

## 20261222.3 (2026-12-22)
- [launcher] new feature: idle screen, a lock-screen style page with the clock, date, weather, battery, music playing and last game, shown in the launcher after a set time without buttons (Settings › Battery and power; 0.19.0);
- [web] docs: how to fix updates that stop with "package key could not be loaded" on consoles still on the 3.2.0 image or older;

## 20261222.2 (2026-12-22)
- [system] fix the speaker playing along with headphones on the Soysauce and other boards with an external amplifier (kernel 40);

## 20261222.1 (2026-12-22)
- [launcher] Arch Player: the address keyboard has ?, =, &, 0 and capitals, and a playlist opened from the game list plays its songs (0.18.9);

## 20261222 (2026-12-22)
- [web] fix: overlay generator gives the R36H (B10X) its own measured battery table, so the percentage no longer jumps mid-discharge (#88);
- [system] fix crackling from the speaker in games on the R36S family: PipeWire's minimum buffer raised to 512 (#111);
- [system] fix zram not starting when /storage is bound from the system partition (#112);
- [launcher] Arch Player: IPTV opens a list file that holds only your list's link, and Files opens IPTV lists in IPTV (0.18.8);

## 20261221 (2026-12-21)
- [system] the console no longer turns itself on when the charger is plugged in while it is off: it powers off again and keeps charging;
- [web] new feature: overlay generator option "Second card slot at 100 MHz" (SD2S) for R36S boards whose second slot stalls at 150 MHz (#105);

## 20261220.4 (2026-12-20)
- [system] fix a threading issue in the Nintendo 64 GLideN64 plugin when compiling shaders and queuing frame swaps;
- [web] overlay generator: an R36S with the Panel 4 screen (V21, V30) runs at 60 Hz; its factory mode named 60Hz ran at 78 Hz and games tied to 60 Hz stuttered (#111);
- [web] PortMaster compatibility report (PDF) available at arch-r.io/portmaster/;

## 20261220.3 (2026-12-20)
- [system] a card written over an old GPT system (dArkOS and others) is no longer a hybrid MBR: the stale GPT header the bootloader restored at every boot is wiped, and Windows mounts EASYROMS again;
- [flasher] 1.7.1: the end of the card is zeroed on every write, so a card that held a GPT system no longer turns into a hybrid MBR at the first boot;

## 20261220.2 (2026-12-20)
- [system] fix a Wi-Fi dongle plugged straight into the OTG port being taken for an internal Wi-Fi adapter: on the R36S and its clones, switching "internal Wi-Fi" off blocked the dongle for good; it is given back on the next boot;

## 20261220.1 (2026-12-20)
- [system] the screen no longer stays black after a PortMaster port that runs Weston in the compatibility mode (Braid): it nests in the system screen, and seatd comes back if a port removed it;
- [system] PortMaster ports that use Weston in the compatibility mode find libjpeg.so.8 and start;
- [system] ports start faster on the R36S: the read-only system folders take 0.08 s instead of 0.32 s;

## 20261220 (2026-12-20)
- [system] ports run with the system folders read-only, so a port can no longer remove a library the launcher needs; a missing one is installed again on its own;
- [system] RetroArch: fix the netplay crash when the other player sends uncompressed data;
- [system] first boot: the card setup notice now shows on the boot screen;

## v3.3.1 (2026-12-19)
> **ArcherOS 3.3.1** New images with every fix since 3.3.0: fresh cards join Wi-Fi and the brightness shortcut works from the first boot.
- [system] release 3.3.1: new images for the R36S family and the AISLPC RG43V PRO, RG52 MINI and RG43H PRO with every fix since 3.3.0 (Wi-Fi on a new network and the brightness shortcut on the first boot, Vulkan for 32-bit ports, MT7601U, PortMaster warning); the 3.3.0 images were removed;
- [system] fix the first-boot card setup notice drawing its text in the top left corner over the boot animation; it now shows on the boot screen;
- [web] overlay generator: the second card slot follows a lower clock from the stock DTB (100 MHz on rf3536k3ka and G80CA clones), listed as a choice; fixes slow reads and stutter from the second card (#105);

## 20261219.1 (2026-12-19)
- [system] fix the "Your OS is not supported by PortMaster" warning coming back every few days;
- [system] DSperate 4.6.0, keeping the SDL audio and layout choices;
- [system] PCSX-ReARMed: drop the obsolete threaded rendering patches on NEON;
- [system] ArcherOS 3.3.1: the system reports v3.3.1; new images with every fix since 3.3.0 follow soon;

## 20261219 (2026-12-19)
- [system] fix the "Your OS is not supported by PortMaster" warning coming back every few days;
- [system] DSperate 4.6.0, keeping the SDL audio and layout choices;
- [system] PCSX-ReARMed: drop the obsolete threaded rendering patches on NEON;
- [system] ArcherOS 3.3.1: the system reports v3.3.1; new images with every fix since 3.3.0 follow soon;

## 20261218.11 (2026-12-18)
- [system] fix pacman reporting the package database as badly signed after an offline update: the database signature now goes with the database;

## 20261218.10 (2026-12-18)
- [system] fix pacman reporting the package database as badly signed after an offline update: the database signature now goes with the database;

## 20261218.9 (2026-12-18)
- [system] fix MT7601U USB Wi-Fi adapters staying dead after their firmware hangs (RK3562): the driver reloads it when the adapter comes back;

## 20261218.8 (2026-12-18)
- [system] fix MT7601U USB Wi-Fi adapters dying mid-session ("send MCU cmd failed: -110"): the driver reloads the firmware when the adapter comes back;
- [system] new feature: archr-wifi-mcu-guard re-plugs an MT7601U whose firmware hangs, at most three times an hour;

## 20261218.7 (2026-12-18)
> **Vulkan for 32-bit ports** 32-bit programs and ports on the R36S and its clones can now use Vulkan 1.3 on the Mali-G31, and 32-bit GLES moves to the same g29p1 driver as 64-bit.
- [system] new feature: Vulkan for 32-bit programs on the RK3326 (Mali-G31): the 32-bit libmali is now g29p1, like the 64-bit one, with Vulkan 1.3 and the Wayland WSI layer;
- [system] fix the 32-bit g29p1 driver crashing in vkCreateInstance and the GLSL linker (build-id pointer left by patchelf);

## 20261218.6 (2026-12-18)
- [system] fix the brightness shortcut not working on the first boot of a new image;

## 20261218.5 (2026-12-18)
> **Wi-Fi on fresh 3.3.0 cards** A card written with the 3.3.0 image could not join a new Wi-Fi network; this update fixes it, and the offline update works without a network.
- [system] fix Wi-Fi not joining a new network on USB adapters that keep iwd scanning (AIC8800DC);
- [system] fix the brightness shortcut not working on the first boot of a new image;

## 20261218.4 (2026-12-18)
- [system] fix RetroAchievements offline queue failing to start;

## 20261218.3 (2026-12-18)
- [system] fix RetroAchievements offline queue failing to start;

## 20261218.2 (2026-12-17)
- [system] RG43V PRO / RG52 MINI, fix: PortMaster downloaded the same update again every time it opened after a port that uses /opt/system/Tools (#107, thanks doster00);
- [system] RG43V PRO / RG52 MINI, fix: USB file transfer (MTP) stopped a second after being turned on from Settings (#108, thanks doster00);

## 20261218.1 (2026-12-17)
- [system] fix: PortMaster downloaded the same update again every time it opened after a port that uses /opt/system/Tools (#107, thanks doster00);
- [system] fix: USB file transfer (MTP) stopped a second after being turned on from Settings (#108, thanks doster00);
- [web] home page: RG43H PRO in the console preview and in the device lists;

## v3.3.0 (2026-12-17)
> **ArcherOS 3.3.0** Arch R is now ArcherOS: new images with Archer Player, a Nintendo 3DS core, a quicker R36S start and offline RetroAchievements (pilot).
- [system] release 3.3.0: Arch R is now ArcherOS; official images for the R36S family and the AISLPC RG43V PRO and RG52 MINI with every update since 3.2.0, Archer Player, the Nintendo 3DS core, the offline RetroAchievements pilot and the Arrow Strike boot animation;
- [system] release 3.3.0: the AISLPC image adds an RG43H PRO profile for user testing; it has not been tested on a real RG43H PRO yet;
- [flasher] 1.7.0: new ArcherOS look; the console picture follows the model you choose; RG43H PRO under AISLPC; AISLPC cards no longer show a screen resolution;
- [flasher] 1.7.0: fix: the progress spinner kept restarting while writing instead of turning;
- [flasher] 1.7.0: Android version in testing (arm64, needs a USB-OTG card reader): writes and verifies the card and recovers from USB transfer errors;
- [web] AISLPC pages say the image left beta in 3.2.0 and add the RG43H PRO (profile, boot file and Flasher 1.7.0);

## 20261217.2 (2026-12-17)
- [system] RG43V PRO / RG52 MINI, Arch R is now ArcherOS on the boot screen, in Tools and over USB and network shares;
- [system] RG43V PRO / RG52 MINI, the new Arrow Strike boot animation keeps moving while the system loads;
- [system] RG43V PRO / RG52 MINI, less work before the launcher opens, especially during display setup and HDMI audio detection;
- [system] RG43V PRO / RG52 MINI, boot profile updates keep the active display and custom boot options;
- [launcher] RG43V PRO / RG52 MINI, open Archer Player from Apps or the carousel for music, video, internet radio and IPTV. It replaces GMU;
- [launcher] RG43V PRO / RG52 MINI, press L3+R3 to control playback over a running game, or Select+X for the RetroArch quick menu;
- [system] RG43V PRO / RG52 MINI, RetroArch clears the old L3+R3 menu shortcut once and keeps other custom bindings;
- [launcher] RG43V PRO / RG52 MINI, live radio and IPTV retry the same station or channel when Wi-Fi comes back;
- [launcher] RG43V PRO / RG52 MINI, Archer Player also has a file manager, archive extraction and PIN-protected Wi-Fi transfers;
- [launcher] RG43V PRO / RG52 MINI, Archer Player adds news, football scores, weather and optional Smart Life controls;
- [launcher] RG43V PRO / RG52 MINI, connect Spotify to Archer Player with Premium and your own Soloist key;
- [launcher] RG43V PRO / RG52 MINI, the stick calibration dot and trail now reflect gain and radial dead zone settings;
- [launcher] RG43V PRO / RG52 MINI, the theme and module stores check the project catalogue before contacting GitHub;
- [launcher] RG43V PRO / RG52 MINI, the Information screen now shows the ArcherOS name and logo;
- [system] RG43V PRO / RG52 MINI, error reports now include the Archer Player playback log;
- [system] RG43V PRO / RG52 MINI, updates preserve the system ID (machine-id) so earlier boot logs stay available;
- [system] RG43V PRO / RG52 MINI, a separate RG43H PRO profile adds left stick mapping, charging and low-battery LEDs and PortMaster support for user testing;
- [system] RG43V PRO / RG52 MINI, new Nintendo 3DS core (Azahar, andr36oid build) in roms/3ds, Vulkan only;
- [launcher] RG43V PRO / RG52 MINI, Archer Player 0.18.7;
- [launcher] RG43V PRO / RG52 MINI, pilot: offline RetroAchievements for RetroArch in Casual mode (RAOfflineProxy), off by default;
- [system] fix: RG52 MINI and RG43H PRO no longer turn on deep sleep automatically (it froze the RG52 MINI); RG43V PRO keeps it;
- [launcher] RG43V PRO / RG52 MINI, fix: modules could stay closed until the launcher restarted after a slow boot;
- [system] RG43V PRO / RG52 MINI, fix: games that crash gpSP (GBA) at start reopen once in mGBA;
- [system] RG43V PRO / RG52 MINI, new: ArcherOS 3.3.0 Stable; consoles that reach this update show v3.3.0 in Settings;

## 20261217.1 (2026-12-17)
- [system] Arch R is now ArcherOS on the boot screen, in Tools and over USB and network shares;
- [system] the new Arrow Strike boot animation keeps moving while the system loads;
- [system] the launcher appeared about 4–6 seconds sooner in R36S boot tests;
- [system] Wi-Fi keeps saved networks when a scan comes back empty or the Wi-Fi service is busy;
- [system] a USB Wi-Fi adapter that stops seeing networks gets one automatic recovery attempt per boot;
- [system] Network now identifies ZTop ZT9101 USB Wi-Fi adapters (350b:9101) and the update installs the driver;
- [system] fixes for Realtek USB Wi-Fi adapters using rtl8xxxu, RTL8821AU and RTL8851BU;
- [system] standalone PPSSPP recognises both God of War games by disc ID in ISO, CSO v1 and CHD files;
- [system] Chains of Olympus and Ghost of Sparta use the andr36oid profile by default, with a 30 fps target, buffer effects and automatic frameskip up to 2. Set psp.framerate_hack30=0 in system.cfg to disable the 30 fps hack;
- [system] standalone PPSSPP defaults to Vulkan for both God of War games on supported libmali drivers. Your renderer choice takes priority;
- [system] PPSSPP saves the Vulkan driver cache between runs. Chains of Olympus reopened 4.2 seconds faster on our R36S Soysauce;
- [launcher] open Archer Player from Apps or the carousel for music, video, internet radio and IPTV. It replaces GMU;
- [launcher] press L3+R3 to control playback over a running game, or Select+X for the RetroArch quick menu;
- [system] RetroArch clears the old L3+R3 menu shortcut once and keeps other custom bindings;
- [launcher] live radio and IPTV retry the same station or channel when Wi-Fi comes back;
- [launcher] Archer Player also has a file manager, archive extraction and PIN-protected Wi-Fi transfers;
- [launcher] Archer Player adds news, football scores, weather and optional Smart Life controls;
- [launcher] connect Spotify to Archer Player with Premium and your own Soloist key;
- [launcher] the stick calibration dot and trail now reflect gain and radial dead zone settings;
- [launcher] the theme and module stores check the project catalogue before contacting GitHub;
- [launcher] the Information screen now shows the ArcherOS name and logo;
- [system] error reports now include the Archer Player playback log;
- [system] updates preserve the system ID (machine-id) so earlier boot logs stay available;
- [system] new Nintendo 3DS core (Azahar, andr36oid build) in roms/3ds, Vulkan only, needs libmali;
- [launcher] Archer Player 0.18.7;
- [launcher] pilot: offline RetroAchievements for RetroArch in Casual mode (RAOfflineProxy), off by default;
- [launcher] new option in Settings › Network: turn off a built-in USB Wi-Fi adapter to free the USB/OTG port;
- [launcher] fix: modules could stay closed until the launcher restarted after a slow boot;
- [system] fix: games that crash gpSP (GBA) at start reopen once in mGBA;
- [web] the changelog shows website-only days like the other blocks: Site as the title, the date underneath;
- [system] new: ArcherOS 3.3.0; consoles that reach this update show v3.3.0 in Settings;

## site (2026-12-16)
- [web] refresh the launcher guide and English screenshots for Ellegance, including the game grid and module store;
- [web] preview Ellegance on the R36S, AISLPC RG43V PRO and RG52 MINI from the home page;
- [web] fix: browsers kept the old screenshots for up to 30 days; pictures now revalidate every 10 minutes;
- [web] fix: Under the hood shows the RK3326 and RK3562 numbers the system runs at today;

## 20261211.12 (2026-12-11)
- [system] updates no longer get stuck on files the package database lost track of: they are overwritten in place, with a copy kept; error reports hide the Arch Player's Spotify secrets;
- [launcher] fix: a gamelist.xml saved with a byte order mark (Skraper) was cut when a game started, and the system lost its metadata and artwork (#104);

## 20261211.11 (2026-12-11)
- [system] updates no longer get stuck on files the package database lost track of: they are overwritten in place, with a copy kept; error reports hide the Arch Player's Spotify secrets;
- [launcher] fix: a gamelist.xml saved with a byte order mark (Skraper) was cut when a game started, and the system lost its metadata and artwork (#104);

## 20261211.10 (2026-12-11)
- [system] PPSSPP 2.0 upstream fixes: crash on stencil reads past the end of memory, crash when leaving NPDRM demos, PMP video double free, framebuffers kept a little longer, menu sliders keep focus with a gamepad, PPGe font fix;
- [web] new option in the overlay generator: internal Wi-Fi on LDO9 (R36XX);

## 20261211.9 (2026-12-11)
- [system] PPSSPP 2.0 upstream fixes: crash on stencil reads past the end of memory, crash when leaving NPDRM demos, PMP video double free, framebuffers kept a little longer, menu sliders keep focus with a gamepad, PPGe font fix;

## 20261211.8 (2026-12-11)
- [system] PPSSPP 2.0 (standalone and RetroArch core): the slowdown since 1.20.4 is fixed: the update refreshes PPSSPP's interface files and a missing buttons.svg no longer rebuilds the interface every frame (God of War back to full speed);
- [system] ports missing a runtime offline point to PortMaster's runtime page;

## 20261211.7 (2026-12-11)
- [system] PPSSPP 2.0 (standalone and RetroArch core): the slowdown since 1.20.4 is fixed: the update refreshes PPSSPP's interface files and a missing buttons.svg no longer rebuilds the interface every frame (God of War back to full speed);
- [system] ports missing a runtime offline point to PortMaster's runtime page;

## 20261211.6 (2026-12-11)
- [system] DSperate (NDS) 4.5.0: RESET restarts the running game, POWER CYCLE goes back to the console menu, new DS-style anti-aliasing on the Vulkan raster; same speed as 4.4.2 in our tests; the layout fix stays;

## 20261211.5 (2026-12-11)
- [system] DSperate (NDS) 4.5.0: RESET restarts the running game, POWER CYCLE goes back to the console menu, new DS-style anti-aliasing on the Vulkan raster; same speed as 4.4.2 in our tests; the layout fix stays;

## 20261211.4 (2026-12-11)
- [system] DSperate (NDS): loading a save state keeps the layout you chose; LAYOUT FROM STATES in the pause menu brings the old behaviour back (temporary patch until DSperate issue #53);

## 20261211.3 (2026-12-11)
- [system] DSperate (NDS): loading a save state keeps the layout you chose; LAYOUT FROM STATES in the pause menu brings the old behaviour back (temporary patch until DSperate issue #53);

## 20261211.2 (2026-12-11)
- [system] battery: the learned capacity now counts a cycle played in sessions with power-offs between them; the counter the kernel picks again at boot no longer drops the cycle when the console was not charged while off (#99);
- [web] docs: PortMaster page explains how to install a runtime on a console without internet, through PortMaster's own runtimes page (#100);

## 20261211.1 (2026-12-11)
- [system] error reports: a service that fails once and comes back by itself a few seconds later (the screen colour service when the display restarts) no longer sends a report;

## 20261211 (2026-12-11)
- [system] error reports: a service that fails once and comes back by itself a few seconds later (the screen colour service when the display restarts) no longer sends a report;

## 20261210.15 (2026-12-10)
- [system] a port that fails now says why on the screen, as the port's own error: a library it lacks (named) or its own failure line, instead of "the game ended with an error (1)"; error reports keep every section when a port script looks like a secret;

## 20261210.14 (2026-12-10)
- [system] a port that fails now says why on the screen, as the port's own error: a library it lacks (named) or its own failure line, instead of "the game ended with an error (1)"; error reports keep every section when a port script looks like a secret;

## 20261210.13 (2026-12-10)
- [system] fix: fMSX (MSX) no longer closes at start when the saved state comes from another core or another model/RAM setting; that state is skipped and the game starts fresh;

## 20261210.12 (2026-12-10)
- [system] fix: fMSX (MSX) no longer closes at start when the saved state comes from another core or another model/RAM setting; that state is skipped and the game starts fresh;
- [web] overlay generator: R36S Soysauce warns that a card flashed with balenaEtcher or Rufus needs extlinux.conf.soysauce copied over extlinux.conf (the Flasher does it); same note in the offline generator and the install guide;
- [web] offline overlay generator: R36 Ultra (GR36-MB) model with its note, and R45H/R46H panels start on the safe CPU speed, as on the page (#93);

## 20261210.11 (2026-12-10)
- [system] fix: Nintendo DS games packed as .7z open in DSperate (they stopped on a white screen); the save stays beside the .7z (#97);

## 20261210.10 (2026-12-10)
- [system] fix: Nintendo DS games packed as .7z open in DSperate (they stopped on a white screen); the save stays beside the .7z (#97);

## 20261210.9 (2026-12-10)
- [system] DSperate (NDS) updated to v4.4.2; cheats are read from /storage/roms/cheats/nds/usrcheat.dat (folder created for you), and next to the game still works;

## 20261210.8 (2026-12-10)
- [system] DSperate (NDS) updated to v4.4.2; cheats are read from /storage/roms/cheats/nds/usrcheat.dat (folder created for you), and next to the game still works;
- [web] overlay generator: Safe (1296 MHz) is pre-selected for R45H/R46H panels, some freeze above it (#93);

## 20261210.7 (2026-12-10)
- [system] fix: Conker's Bad Fur Day (N64) opens with the glide64mk2 video plugin; GLideN64 closed it a few seconds in;

## 20261210.6 (2026-12-10)
- [system] fix: Conker's Bad Fur Day (N64) opens with the glide64mk2 video plugin; GLideN64 closed it a few seconds in;

## 20261210.5 (2026-12-10)
- [launcher] fix: the launcher no longer runs out of memory with the Canvas theme (RG43V PRO, 0.13.2);

## 20261210.4 (2026-12-10)
- [launcher] fix: the launcher no longer runs out of memory with the Canvas theme (a tall drawing is drawn within its size, 0.13.2);

## 20261210.3 (2026-12-10)
- [system] fix: ports start with the current PortMaster, tools on the second card show up, quieter port reports (RG43V PRO, archr 131);

## 20261210.2 (2026-12-10)
- [system] fix: ports start with the current PortMaster even if its app was never opened;
- [system] fix: tools on the second SD card show up in the tools menu;
- [system] fix: error reports no longer flag ports that worked;
- [system] fix: the Debian compatibility mode is no longer turned on for a port that only failed for lack of internet;

## 20261210.1 (2026-12-09)
- [launcher] new feature: a memory black box in the launcher for the next out-of-memory report (launcher 0.13.1); kernel lockup detectors on from the start of boot;

## 20261210 (2026-12-09)
- [system] fix: a hang no longer leaves R36S clones with a black screen; a frozen system restarts the console through the RK817 power chip (kernel 35);
- [launcher] new feature: a memory black box in the launcher for the next out-of-memory report (launcher 0.13.1);

## 20261209.20 (2026-12-09)
- [system] fix: on a worn battery the percentage falls to the real level near empty instead of staying at 20-35% until the console dies (kernel: rk817 rested voltage);

## 20261209.19 (2026-12-09)
- [system] fix: USB internet mode resolves names; connman hands its DNS to systemd-resolved and no longer takes resolv.conf over (#92);

## 20261209.18 (2026-12-09)
- [system] fix: USB internet mode resolves names; connman hands its DNS to systemd-resolved and no longer takes resolv.conf over (#92);

## 20261209.17 (2026-12-09)
- [launcher] new feature: a notice before a port opens in compatibility mode (launcher 0.13.0); a port the older compatibility image could not help gets another try;

## 20261209.16 (2026-12-09)
- [launcher] new feature: a notice before a port opens in compatibility mode, once per port and again when the port is updated (launcher 0.13.0);
- [system] fix: a port the older compatibility image could not help gets another try with the new one;

## 20261209.15 (2026-12-09)
- [system] fix: ports made for other systems find libsndio, libbsd and libmd (#79); the Debian port compatibility layer now carries every library those ports expect;

## 20261209.14 (2026-12-09)
- [system] fix: ports made for other systems find libsndio, libbsd and libmd (GTA SA for the BatleXP G350, #79);
- [system] new feature: the Debian port compatibility layer now carries every library ports for other systems expect;

## 20261209.13 (2026-12-09)
- [system] fix a USB Wi-Fi adapter staying off until a reboot after the USB port dropped (for example when the charger is unplugged): it is probed again by itself;

## 20261209.12 (2026-12-09)
- [system] fix a USB Wi-Fi adapter staying off until a reboot after the USB port dropped (for example when the charger is unplugged): it is probed again by itself;

## 20261209.11 (2026-12-09)
- [system] new: an abrupt boot report says why the power chip last turned the console off and on (power button held, low battery, overheating, or a reset that never cut the power);

## 20261209.10 (2026-12-09)
- [system] new: an abrupt boot report says why the power chip last turned the console off and on (power button held, low battery, overheating, or a reset that never cut the power);

## 20261209.9 (2026-12-09)
- [system] fix RTL8188ETV/8188EUS Wi-Fi dongles dropping the connection by themselves: the driver's own power saving is off;

## 20261209.8 (2026-12-09)
- [system] fix the RG52 MINI's screen shown sideways: the portrait panel is turned for the interface (fbcon=rotate:1), from the first boot after the update;

## 20261209.7 (2026-12-09)
- [system] fix the clock jumping 10-11 days when another OS shares the card: the RK817 clock chip is read as the Gregorian calendar, and a console updated from an older kernel has its clock moved forward once (#89);
- [launcher] fix the Wi-Fi status naming the last network chosen by hand instead of the one iwd joined (launcher 0.12.3, #90);

## 20261209.6 (2026-12-09)
- [system] fix the clock jumping 10-11 days when another OS shares the card: the RK817 clock chip is read as the Gregorian calendar, and a console updated from an older kernel has its clock moved forward once (#89);
- [launcher] fix the Wi-Fi status naming the last network chosen by hand instead of the one iwd joined (launcher 0.12.3, #90);

## 20261209.5 (2026-12-09)
- [launcher] fix the Favorites tab of themes with shelves (Ellegance) showing 0 games (launcher 0.12.2, #91);

## 20261209.4 (2026-12-09)
- [launcher] fix the Favorites tab of themes with shelves (Ellegance) showing 0 games (launcher 0.12.2, #91);
- [web] overlay generator: new model R36H (HL-R36H-V21), built for the RGB10X base it boots: joypad, sound and A/B right (#88);

## 20261209.3 (2026-12-09)
- [system] fix .m3u playlists saved with a UTF-8 BOM (Windows Notepad) failing to open the first disc;

## 20261209.2 (2026-12-09)
- [system] fix .m3u playlists saved with a UTF-8 BOM (Windows Notepad) failing to open the first disc;

## 20261209.1 (2026-12-09)
- [system] fix: a slow DNS answer during an update download is a network problem, not an error (RK3562);

## 20261209 (2026-12-09)
- [system] fix: a slow DNS answer during an update download is a network problem, not an error;

## 20261208.7 (2026-12-08)
- [system] fix DuckStation (PS1) crashing when leaving a game with the libmali GPU driver: the exit and the save state now finish cleanly;

## 20261208.6 (2026-12-08)
- [system] RG43V PRO / RG52 MINI: an update interrupted by a power cut finishes itself at the next boot, a broken package keyring is made again, and programs asking for huge pages are no longer killed with memory free (issue #87);

## 20261208.5 (2026-12-08)
- [system] fix programs that ask for huge pages (Stockfish, for example) being killed with hundreds of MB free on 1 GB consoles (issue #87);

## 20261208.4 (2026-12-08)
- [system] fix consoles that found no updates because their package keyring got broken ("The Arch R package key could not be loaded"): the keyring is made again;

## 20261208.3 (2026-12-08)
- [system] R36 Ultra (GR36-MB) support: the original image now carries the eeclone DTB and extlinux.conf.eeclone;
- [system] fix clones with the external amplifier losing the speaker from the second boot on (headphones still worked);
- [system] fix an update interrupted by a power cut leaving the console on a black screen: the next boot finishes it, and a corrupted downloaded package is fetched again;
- [web] overlay generator: new R36 Ultra option (original image + eeclone DTB), with the boot files to download;

## 20261208.2 (2026-12-08)
- [system] fix the speaker and headphone pop in the menu after some seconds of silence and on the next click: the audio path now stays powered while the console is on (issue #80);

## 20261208.1 (2026-12-08)
- [system] RG43V PRO / RG52 MINI, new feature: animated Pixel Odyssey boot screen with the current boot step, from power-on to the launcher;

## 20261208 (2026-12-08)
> **New boot screen** The Arch R Pixel Odyssey animation now plays from power-on until the launcher, with the current boot step under it.
- [system] new feature: animated Pixel Odyssey boot screen with the current boot step, from power-on to the launcher;

## 20261207.17 (2026-12-07)
- [system] RG43V PRO / RG52 MINI, fix ports that need libtinyxml2.so.10 (Ship of Harkinian HD): it now comes with PortMaster;

## 20261207.16 (2026-12-07)
- [system] fix ports built on Arch or Debian that need libtinyxml2.so.10 (Ship of Harkinian HD did not start): it now comes with PortMaster;

## 20261207.15 (2026-12-07)
- [system] RG43V PRO / RG52 MINI, new feature: Bluetooth on v14 boards (AIC8800 Wi-Fi), whose driver left it off; thanks to doster00 (PR #78); v10 boards (RK915) have no Bluetooth;

## 20261207.14 (2026-12-07)
- [system] RG43V PRO / RG52 MINI, fix DSperate hotkeys: FN was missing from the controller mapping, so FN + Start (pause menu) and the rest never fired (#85);

## 20261207.13 (2026-12-07)
- [system] fix DSperate hotkeys on the R36S family: FN was missing from the controller mapping, so FN + Start (pause menu), FN + R1/L1 (layout) and the rest never fired (#85);

## v3.2.0 (2026-12-07)
> **Arch R 3.2.0** New official images for the R36S family and the first Stable release for the RG43V PRO and RG52 MINI, with PS2 and GameCube on the AISLPC.
- [system] release 3.2.0: official images for the R36S family and the first Stable image for the AISLPC RG43V PRO and RG52 MINI, with every update since 3.1.2; the clone image boots the BatleXP G350 (extlinux.conf.g350);
- [system] release 3.2.0: older release images removed from GitHub so nobody flashes an outdated system; their source code stays;
- [flasher] 1.5.0: new BatleXP G350 option (clone image, switches to extlinux.conf.g350); RG43V PRO 1024x600 removed, AISLPC confirmed there is no such official model;
- [flasher] 1.5.1: fix Linux flash failing with Interactive authentication required when the sleep lock is refused (#17), and Windows giving up on a boot partition still being mounted (#26);

## 20261207.12 (2026-12-07)
- [system] RG43V PRO / RG52 MINI, new: Arch R 3.2.0 Stable; consoles that reach this update show v3.2.0 in Settings;

## 20261207.11 (2026-12-07)
- [system] new: Arch R 3.2.0; consoles that reach this update show v3.2.0 in Settings;

## 20261207.10 (2026-12-07)
- [launcher] fix: RK3562: the low-battery LED blink option shows in Battery and power; launcher 0.12.1;

## 20261207.9 (2026-12-07)
- [launcher] fix: the LED section in Battery and power (Power LED, LED color, low-battery blink) shows again; launcher 0.12.1;

## 20261207.8 (2026-12-07)
- [system] fix: ArkOS ports that call /usr/local/bin/retroarch (Paprium) start again;

## 20261207.7 (2026-12-07)
- [system] new feature: blink the LED while the battery is low, until the charger is plugged in (launcher 0.12.0);

## 20261207.6 (2026-12-07)
- [system] new feature (experimental): HDMI on the RK3562 (RG43V PRO, RG52 MINI): picture and sound go to the TV and the built-in screen turns off while the cable is in, as on the stock firmware; not tried on a real TV yet, reports welcome;
- [flasher] fix cards above 128 GB not listed on Windows and Linux: the limit is now 2 TB on every system (1.4.2, #82);

## 20261207.5 (2026-12-07)
- [system] new feature: PlayStation 2 on the RK3562 (RG43V PRO and other AISLPC): ARMSX2 on Vulkan; needs a PS2 BIOS (SCPH*.BIN) in roms/bios;
- [system] new feature: GameCube, Wii and WiiWare on the RK3562: Dolphin on Vulkan; games in roms/gamecube and roms/wii, Start+Select leaves the game;

## 20261207.4 (2026-12-07)
- [system] new feature: real sleep by default on the RG43V PRO (deep sleep, about 13 mA, wakes with the power button; s2idle after the NPU upscale was used); turning it off in Settings stays off;
- [system] fix battery reading on the RK3562: upstream rk817 charger fixes (kernel 7.3.7-28);

## 20261207.3 (2026-12-07)
- [system] fix the screen briefly going back to the default gamma on shutdown and restart (#80);
- [system] fix the lowest volume steps staying loud before mute: they now fade toward silence, 20 % and up unchanged (#80);
- [system] new feature: Settings › Battery and power › Power LED on/off where the console can, or LED color green/red on the R36S (its LED never goes dark);
- [system] new feature: blink the LED while the battery is low, until the charger is plugged in (launcher 0.12.0);
- [web] fix overlay generator: boards whose stock tree describes no LEDs are marked so the LED options stay hidden;

## 20261207.2 (2026-12-07)
- [system] fix the screen briefly going back to the default gamma on shutdown and restart (#80);
- [system] fix the lowest volume steps staying loud before mute: they now fade toward silence, 20 % and up unchanged (#80);

## 20261207.1 (2026-12-07)
- [launcher] fix module widgets overflowing their band in the Start menu's control style (Ellegance): value on the name's row, detail under the bar (0.11.5, #81);

## 20261207 (2026-12-07)
- [launcher] fix module widgets overflowing their band in the Start menu's control style (Ellegance): value on the name's row, detail under the bar (0.11.5, #81);

## 20261206.6 (2026-12-06)
- [system] fix N64 standalone controls on the R36S Soysauce (its pad had no button layout);

## 20261206.5 (2026-12-06)
- [system] fix MSX and MSX 2 games not starting: fMSX is now the default core (needs no BIOS), blueMSX stays as a choice;

## 20261206.4 (2026-12-06)
- [system] fix MSX and MSX 2 games not starting: fMSX is now the default core (needs no BIOS), blueMSX stays as a choice;

## 20261206.3 (2026-12-06)
- [system] PortMaster 2026.11.17, brought up from an older one on its next start;
- [system] fix PortMaster seeing one analog stick on the RG43V PRO and RG52 MINI;
- [system] fix PortMaster in another language leaving ports and the terminal without a locale;
- [web] fix the overlay generator's BatleXP G350: it is a clone-type board; flash the clone image, the overlay carries only the screen, and the G350 DTB with its extlinux.conf.g350 are offered for download;

## 20261206.2 (2026-12-06)
- [system] PortMaster 2026.11.17; an older PortMaster is brought up to it on its next start;
- [system] fix PortMaster in another language leaving ports and the terminal without a locale ("foot: invalid locale");

## 20261206.1 (2026-12-06)
- [system] RG43V PRO / RG52 MINI, new feature: armGBA and arqGBA as Game Boy Advance, Game Boy and Game Boy Color choices;

## 20261206 (2026-12-06)
- [system] new feature: armGBA and arqGBA, Game Boy Advance, Game Boy and Game Boy Color cores with an ARM recompiler, as choices in Settings › Games (gpSP and Gambatte stay the defaults);

## 20261205.8 (2026-12-05)
- [launcher] RG43V PRO / RG52 MINI, the same BIOS page fix (#77); launcher 0.11.4;

## 20261205.7 (2026-12-05)
- [launcher] Settings › Games › BIOS opens on the system chosen in Games and says when it needs no BIOS (it opened on the first system of the list, #77); launcher 0.11.4;

## 20261205.6 (2026-12-05)
- [launcher] RG43V PRO / RG52 MINI, the same Dreamcast fix: a game whose system default emulator changed after its core was chosen starts again; launcher 0.11.3;

## 20261205.5 (2026-12-05)
- [launcher] fix Dreamcast (and any system whose default emulator changed) failing to start when an older core choice was saved; launcher 0.11.3;

## 20261205.4 (2026-12-05)
- [system] R36S Soysauce: DraStic, mupen64plus and PPSSPP use the R36S controls (D-pad, stick and the DraStic menu work);
- [web] DTB generator: Select and FN are no longer swapped on the Soysauce Y3506 V05 batch 2551;

## 20261205.3 (2026-12-05)
- [system] RG43V PRO / RG52 MINI, fix games started by other frontends that put the system, core and emulator before the game (-P nes -C nestopia -E retroarch);

## 20261205.2 (2026-12-05)
- [system] fix games started by other frontends that put the system, core and emulator before the game (-P nes -C nestopia -E retroarch);

## 20261205.1 (2026-12-05)
- [system] RG43V PRO / RG52 MINI, DS games start on DSperate by default (as fast as DraStic, with screen layouts and picture-in-picture); DraStic stays a choice;
- [system] RG43V PRO / RG52 MINI, fix closing a port with the exit shortcut no longer reports an error;
- [launcher] RG43V PRO / RG52 MINI, 0.11.2: DSperate saves and BIOS note;

## 20261205 (2026-12-05)
- [system] Dreamcast starts on Flycast standalone by default (full speed in Soulcalibur and other games that ran slow);
- [system] new feature: DSperate, a new DS emulator, as a choice per game (Mario Kart DS at full speed on it); DraStic stays the default;
- [system] fix closing a port with the exit shortcut no longer reports an error;
- [launcher] 0.11.2: DSperate saves and BIOS note;

## 20261204.6 (2026-12-04)
- [launcher] RG43V PRO / RG52 MINI, fix the game list: the tracks a disc sheet names (a PS1 Track 02.bin, a CloneCD .img, a Dreamcast .raw) are no longer listed as games; only the .cue, .ccd or .gdi is (launcher 0.11.1);

## 20261204.5 (2026-12-04)
- [launcher] fix the game list: the tracks a disc sheet names (a PS1 Track 02.bin, a CloneCD .img, a Dreamcast .raw) are no longer listed as games; only the .cue, .ccd or .gdi is (launcher 0.11.1);

## 20261204.4 (2026-12-04)
- [launcher] RG43V PRO / RG52 MINI, new feature: Settings › Games › Output resolution (full / half) per system and per game; half draws the game at half size and the display enlarges it, so the GPU works less and runs cooler (PSP is half by default; launcher 0.11.0);
- [system] RG43V PRO / RG52 MINI, fix the empty PICO-8 Splore entry: it now only shows where the official PICO-8 is installed;

## 20261204.3 (2026-12-04)
- [launcher] launcher 0.11.0: Settings › Games › Output resolution (full / half) for screens 768 lines or more; no RK3326 console has one, so nothing changes on them;
- [system] fix the empty PICO-8 Splore entry: it now only shows where the official PICO-8 is installed;

## 20261204.2 (2026-12-04)
- [system] RG43V PRO / RG52 MINI, fix: a factory reset no longer blocks later updates;
- [launcher] RG43V PRO / RG52 MINI, new feature (0.10.0): a game that saves no state gets its own low battery warning at 10% and 5%;
- [system] RG43V PRO / RG52 MINI, fix: updates no longer download every package twice;
- [system] RG43V PRO / RG52 MINI, Panfrost: Mesa with Bifrost shader compiler fixes (same speed);

## 20261204.1 (2026-12-04)
- [launcher] new feature (0.10.0): a game that saves no state gets its own low battery warning at 10% and 5%, to save in the game before the power off;

## 20261204 (2026-12-04)
- [system] fix: a factory reset no longer blocks later updates;

## 20261203.12 (2026-12-03)
- [system] fix Dreamcast (Flycast in RetroArch) frame skipping stuttering below 30 fps; it now holds a steady 30 fps;
- [web] new feature: the overlay generator supports the BatleXP G350 (both screen versions);

## 20261203.11 (2026-12-03)
- [system] fix freezes and restarts when a USB Wi-Fi adapter (8188eu, 8821cu, 8812au, 88x2bu, 8814au, 8821au, rt2800usb) drops off or is unplugged;

## 20261203.10 (2026-12-03)
- [system] RG43V PRO / RG52 MINI, fix: an update that loses its network halfway says "no network" instead of failing, and sends no error report; the card setup at boot no longer stops when many partitions appear at once;
- [system] RG43V PRO / RG52 MINI, RetroArch: Flycast without its render thread: same 60 fps with about 4% less CPU;

## 20261203.9 (2026-12-03)
- [system] RG43V PRO / RG52 MINI, Flycast (standalone): picking Vulkan opens it in Vulkan on LibMali Next; OpenGL stays the default (60 fps both ways in Crazy Taxi and Soulcalibur);

## 20261203.8 (2026-12-03)
- [system] Flycast (standalone): picking Vulkan in a game's settings opens it in Vulkan on LibMali Next (it went back to OpenGL silently); OpenGL stays the default;

## 20261203.7 (2026-12-03)
- [system] fix: an update that loses its network halfway (DNS) now says "no network" instead of "install failed", and sends no error report;
- [system] fix: the card setup at boot no longer stops when many partitions appear at once;

## 20261203.6 (2026-12-03)
- [system] RG43V PRO / RG52 MINI: mpv keeps Vulkan (as before) and gains OpenGL ES; ports that ask for a Wayland OpenGL context, like R36H Media Player, start;

## 20261203.5 (2026-12-03)
- [system] mpv: Vulkan first on Wayland (less CPU with LibMali); OpenGL ES when Vulkan is not there (Panfrost: 70% CPU instead of 125%);

## 20261203.4 (2026-12-03)
- [system] mpv: videos play on the GPU (about 40% less CPU, no dropped frames on the R36S); ports that ask for a Wayland GPU context, like R36H Media Player, start;

## 20261203.3 (2026-12-03)
- [system] RG43V PRO / RG52 MINI, Mesa Panfrost 26.3.1-2: glthread and BO cache improvements (MRs 43695, 46174): glmark2 +17%, God of War 50 fps; LibMali Next unchanged;

## 20261203.2 (2026-12-03)
- [system] RG43V PRO / RG52 MINI: thermal control as the factory (power_allocator, 75-85 C, 685 mW): a heavy load is held at about 85 C instead of reaching 100 C, and games keep the CPU and GPU at full speed (God of War 60 fps for 10 min);

## 20261203.1 (2026-12-03)
- [system] RG43V PRO / RG52 MINI: LibMali Next (Mali g29p1 + kernel driver r54p3): Vulkan 1.3, glmark2 +11%, God of War (PPSSPP) at 60 fps in OpenGL and Vulkan; launcher 0.9.2;

## 20261203 (2026-12-03)
- [system] fix: the game folders step no longer fails the card setup at boot (and sends an error report) when one folder cannot be made;
- [system] fix: libbz2.so.1 for ports built on other systems (Ship of Harkinian);

## 20261202.11 (2026-12-02)
- [system] RG43V PRO / RG52 MINI: linux 7.3.7; CPU and GPU never under the chip's own minimum voltage (OTP mbist-vmin), speeds unchanged; factory panel power-down waits; GPU at its lowest step before sleep;

## 20261202.10 (2026-12-02)
- [system] fix a port copied without its runtime (Stardew Valley without mono): it is downloaded even on a PortMaster never opened;
- [web] fix pages showing "This page couldn't load" in a tab opened before a site update (overlay generator): the page reloads itself;

## 20261202.9 (2026-12-02)
- [system] fix ports on the second card that look for PortMaster in their own folder (pm_finish: command not found): they find Arch R's;

## 20261202.8 (2026-12-02)
- [system] updates: a package with kernel modules (GPU, Wi-Fi) asks for a restart;
- [system] fix USB Wi-Fi adapter that fails every join after a restart: re-plugged in software and reconnects;

## 20261202.7 (2026-12-02)
- [system] RK3326 memory at 666 MHz instead of 528 (about 20% more bandwidth, God of War PSP 23 to 25.5 fps); a console that cannot take it goes back to 528 by itself after two failed boots; linux 29, archr 110;

## 20261202.6 (2026-12-02)
- [system] LibMali Next: the GPU raises its clock as soon as a game needs it, also in the auto GPU mode (devfreq thresholds 40/10 instead of 90/5); mali-bifrost 4;

## 20261202.5 (2026-12-02)
- [system] fix consoles crashing when the GPU power domain does not answer (failed to get ack on domain): the error now reaches the driver (backported pmdomain fixes); Mesa Panfrost: GPU reset right after a bus fault instead of a 500 ms wait per job, and the GPU kept powered while a job timeout is handled; linux 28;

## 20261202.4 (2026-12-02)
- [launcher] fix the shelves (Ellegance's Home) and the Library grid showing a text card instead of the console picture for every system past the twelfth (NES, Neo Geo Pocket, PC Engine and more on consoles with many systems); launcher 0.9.2;

## 20261202.3 (2026-12-02)
- [system] fix ports whose script runs with set -u (Yakumo) stopping at once with an unbound variable in PortMaster's control.txt;

## 20261202.2 (2026-12-02)
- [launcher] fix Ellegance (and themes without their own pictures) showing a text card instead of a console picture for 22 systems: 3DO, Lynx, Atari 800, C64, CD-i, Channel F, Famicom Disk System, Game & Watch, Intellivision, Mega Duck, Odyssey 2, PC-FX, Super Cassette Vision, Sega 32X, SG-1000, Supervision, Vectrex, VIC-20, Virtual Boy, WonderSwan and WonderSwan Color, ZX81 (Evan Amos photos, Wikimedia Commons); launcher 0.9.1;

## 20261202.1 (2026-12-02)
- [system] new feature: glthread on the Mesa Panfrost driver for every OpenGL program: OpenGL work runs on its own CPU core (Flycast in RetroArch 34 -> 56 fps on the R36S, PPSSPP in OpenGL slightly faster); LibMali Next is not affected;

## 20261202 (2026-12-02)
> **Vulkan on LibMali Next** The R36S family gets the newer Mali driver: OpenGL ES 3.2 and Vulkan 1.3 together, so PPSSPP can use Vulkan without switching to Mesa Panfrost.
- [system] new feature: LibMali Next GPU driver on the R36S family: the Mali-G31 64-bit user driver g29p1 (OpenGL ES 3.2 and Vulkan 1.3) with Arm's Bifrost kernel driver r54p3; a Vulkan window layer for Wayland lets PPSSPP and other Vulkan programs run on it too, not only on Mesa Panfrost; 32-bit programs keep the g24p0 driver;
- [launcher] the GPU driver choice names the drivers: LibMali Next and Mesa Panfrost; the renderer row offers Vulkan on LibMali Next too; launcher 0.9.0;
- [system] fix the launcher crashing on start with the new Mali driver on consoles whose image left an old libmali file behind: the GPU driver service removes it;
- [system] fix updates downloading every package twice: an update now installs what it downloaded, so a connection drop between download and install no longer leaves it half done (takes effect from the next update on);

## 20261201.1 (2026-12-01)
- [launcher] fix: a saved Wi-Fi network joins with its stored password instead of asking for it again;
- [launcher] fix: on the R45H the internal Wi-Fi is no longer reported as a busy USB port;
- [system] fix: R45H and R46H screens wake from the alternative sleep without turning white;
- [system] fix: remote support follows a new connection after the network changes and shows the session as connected;

## 20261201 (2026-12-01)
> **Battery percentage that matches** R36S consoles learn their battery's real capacity over a full charge and discharge, so the percentage no longer shows 20% on an empty battery.
- [system] new feature: the battery percentage follows the real battery on R36S consoles: Arch R learns each pack's real capacity from a full charge to the low battery power off (instead of the 3200 mAh the device tree declares) and the gauge reads 0% when the pack is empty (an R36S V22 used to show 23% there); RK817 gauge fixes from Chris Morgan's V2 series (state of charge at boot, recalibration after sleep) (#74, #75);
- [system] fix A and B swapped in the launcher on eeclone clones with an old overlay: the clone device tree now reports the R36S pad identity;

## 20261130.10 (2026-11-30)
- [system] fix R36S consoles powering off from heat under heavy load: the CPU thermal control now uses power_allocator, which holds the chip near 82 C instead of letting it reach the 115 C shutdown;
- [system] fix ports that need liblz4 at run time (NextOS Stardew Valley): the shared library now ships;
- [system] fix boot scripts timing out on slow SD cards (limit raised from 60 s to 120 s);

## 20261130.9 (2026-11-30)
- [system] fix updates stopping halfway (not overwriting dir with file /roms) on consoles where a port had turned /roms into a folder; the link comes back at boot and before installing, and the folder's files go to the ROMs partition;

## 20261130.8 (2026-11-30)
- [launcher] fix Settings showing default values (60% volume) for a moment on the first opening after power on (#74); launcher 0.8.1;

## 20261130.7 (2026-11-30)
- [launcher] new feature: launcher 0.8.0 reorganizes Settings into 12 clear sections (Network, Sound and screen, Controls, Games, Library, Appearance, Achievements, Battery and power, Performance, Storage, Region and language, System); nothing saved changes, a one-time notice explains it;
- [system] new feature: real sleep as an experimental option in Battery and power (off by default; it can freeze some consoles);
- [web] docs: new Settings page with where every option is and what it does, and where each one moved from;

## 20261130.6 (2026-11-30)
- [system] new feature: small offline update files (only the packages that changed) for consoles on one exact version; the console refuses them on any other version and asks for the full file; launcher 0.7.6;
- [web] update page: tell it your console's version and it shows the one file to download (the small one when it exists for that version, else the full one);

## 20261130.5 (2026-11-30)
- [launcher] performance: launcher 0.7.5 brings back the faster theme screens (11-15% less work per frame than 0.7.4) with bounded caches, and a theme video background no longer leaks graphics memory;

## 20261130.4 (2026-11-30)
- [system] fix: apps that start games with an unfilled command line (ROM stores) get the right system and the system's default core, PortMaster runtimes keep their execute permission, and the exit shortcut closes such an app after it reinstalls itself;

## 20261130.3 (2026-11-30)
- [system] fix: changing the suspend mode in Settings no longer fails with Could not apply (the power service hit its restart limit);

## 20261130.2 (2026-11-30)
- [launcher] fix: launcher 0.7.4 goes back to 0.7.2's drawing; 0.7.3 kept using more memory and the launcher could be closed for lack of it;

## 20261130.1 (2026-11-30)
- [system] fix: a game started by another app with the system left as %SYSTEM% (a ROM store that copies the command line) finds its system from the ROM's folder;

## 20261130 (2026-11-30)
- [launcher] performance: launcher 0.7.3 opens and moves theme screens faster (each view built once, texts laid out once, a hashed text cache); the slowest frames drop by up to half;

## 20261129.7 (2026-11-29)
- [launcher] fix: the theme store's Use now applies and saves the theme at once (it was lost when the store was opened from the START shortcut); launcher 0.7.2;
- [web] docs: theme keys and behaviours of launcher 0.6.2 to 0.7.2;

## 20261129.6 (2026-11-29)
- [launcher] new feature: launcher 0.7.1 draws themes converted from ES-DE like the original (grids, carousels, wheels, sounds, scrolling text, button hints); large themes open faster and use less memory;
- [launcher] theme store: Adroit 1.1.0, equal to the original ES-DE theme (needs launcher 0.7.1);
- [launcher] theme store: Alekfull NX 1.1.0, equal to the original ES-DE theme (needs launcher 0.7.1);
- [launcher] theme store: Artflix Revisited 1.1.0, equal to the original ES-DE theme (needs launcher 0.7.1);
- [launcher] theme store: Atelier 1.1.0, equal to the original ES-DE theme (needs launcher 0.7.1);
- [launcher] theme store: Canvas 1.1.0, equal to the original ES-DE theme (needs launcher 0.7.1);
- [launcher] theme store: Colorful Revisited 1.1.0, equal to the original ES-DE theme (needs launcher 0.7.1);

## 20261129.5 (2026-11-29)
- [system] fix: on R36S clone boards the launcher and SDL programs read A as A again (the clone pad had no mapping, so A and B came swapped outside RetroArch);
- [web] overlay generator: clone overlays carry the R36S pad identity, so the A/B swap option now swaps the launcher and RetroArch together;
- [web] new feature: offline overlay generator as a ready-made program for Windows, macOS and Linux (no Python needed): double-click, answer the questions step by step in English, Portuguese, Spanish or Russian;

## 20261129.4 (2026-11-29)
- [system] fix: a PortMaster left zero-filled by a power cut (not only empty) is repaired before the next port; ports whose runtime could not be fetched because of it (Timespinner: mono not found) start again;

## 20261129.3 (2026-11-29)
- [launcher] new feature: remote support (launcher 0.7.0). Settings, System, Remote support opens a session for the Arch R team only when you allow it: a code on screen, a notice at the top while it is on (in games too), it ends when you choose or after 60 minutes;

## 20261129.2 (2026-11-29)
- [system] fix: emulators that were never installed (AdvanceMame for CPS1/2/3, the Media Player ffmpeg core, the BK system) are no longer offered; Hatari standalone for Atari ST starts again;

## 20261129.1 (2026-11-29)
- [system] fix: a tap on FN now closes the Music Player, which saves no state and used to stay open (players were left with the power button);

## 20261129 (2026-11-29)
- [system] fix: a PortMaster left with empty files after a power cut (every port failing with pm_finish: command not found) is repaired from the bundled release before the next port;

## 20261128.4 (2026-11-28)
- [system] fix: a game opened by another launcher (a game hub, an older script) with only its libretro core starts in RetroArch instead of failing;

## 20261128.3 (2026-11-28)
- [system] fix: on the RG43V PRO and RG52 MINI the power button no longer freezes the console in a kernel sleep state; it turns the screen off and pauses, as on the R36S;
- [web] theme store: Adroit, Alekfull NX, Canvas and Colorful Revisited (from ES-DE); Atelier 1.0.2; every Arch R system, collection and app gets art in each theme's style;
- [web] theme store: Artflix Revisited (from ES-DE, by TheGrizzMD); Alekfull NX and Canvas 1.0.2;

## 20261128.2 (2026-11-28)
- [launcher] new feature: the theme store installs a theme's clips (mp4 up to 8 MB) and shows its whole author and license; a rounded tinted picture keeps its tint; the quick menu shows one row of button hints; launcher 0.6.1 (9d1f54a);
- [web] theme store: Atelier 1.0.1, readable option names and no white box for a game without a cover;
- [web] docs: themes and modules for launcher 0.6.1 (store clips, real store limits, es2theme --store);

## 20261128.1 (2026-11-28)
- [system] fix: error reports show the screen size a port really ran at (a 640x480 console no longer reads 1024x768);
- [web] theme store: Atelier 1.0.0 (by gerrykeys, from ES-DE), line drawings of every controller and the history of each system; needs launcher 0.6.0;

## 20261128 (2026-11-28)
- [launcher] new feature: themes converted from ES-DE draw like the original: per-system values ([system.ID.vars]), elements only in collections (when.collection), ${game.players.count}; an element at opacity 0 is not drawn; launcher 0.6.0 (183bcd1);
- [system] fix: ports made for PC that call unclutter-remote (show/hide the mouse pointer) no longer fail;
- [web] docs: themes for launcher 0.6.0 (per-system values, when.collection, ES-DE themes);

## 20261127.18 (2026-11-27)
- [system] fix: ports made for dArkOS/ArkOS that call love (LÖVE) run with PortMaster's LÖVE 11.5 runtime instead of failing with "love: command not found";
- [web] module store: Itch.io 0.3.0 — bought games (sign in with the phone once itch.io allows it, or with an API key in the settings), a download's progress and speed on the game's page, A cancels a download (needs launcher 0.5.0);
- [web] module store: Itch.io 0.3.1 — signing in with the phone works (itch.io's login finished on arch-r.io/itchio/callback; the one-time code it leaves there is useless without the secret that stays on the console);
- [flasher] fix: 1.4.1 — on Windows, "Verification failed" on good cards: automount is off while flashing and the partition table is written last; a failed verify logs where the card differs;

## 20261127.17 (2026-11-27)
- [launcher] new feature: app detail screens show their wait by the buttons (steps, bytes, speed, time left; A cancels a download); buttons always on one line with whole words; launcher 0.5.0 (3b7f58c);
- [system] fix: after an update the overlay (volume, cards, the screen before a game) restarts at once instead of at the next boot;
- [web] docs: module API, detail waits (transfer), button hint and disabled;

## 20261127.16 (2026-11-27)
- [launcher] new feature: screen before a game while it downloads a PortMaster runtime or the Debian runtime, the RPG Maker files, or unpacks a Dreamcast disc: steps, bytes, speed and time left instead of a black screen; B cancels; launcher 0.4.0 (dac60a9);
- [system] fix: the panfrost GPU power domain fix now also reaches the RG43V Pro;

## 20261127.15 (2026-11-27)
- [launcher] fix: a game reopened at power on (Resume) that froze or reset the console is not reopened at the next power on; launcher 0.3.1 (3c2e09e);

## 20261127.14 (2026-11-27)
- [system] fix: with the panfrost GPU driver the GPU power domain stays up, as with libmali; an idle GPU that failed to come back after a reset froze the console (kernel panic);

## 20261127.13 (2026-11-27)
- [launcher] new feature: Port compatibility shows the Debian download on its row (percent, bytes, speed, time left) and A cancels it; launcher 0.3.0 (ab1e6d3);
- [launcher] fix: messages on the compatibility, save sync and controls pages showed as a generic failure;

## 20261127.12 (2026-11-27)
- [launcher] new feature: installing from the theme or module store shows a progress window (step, bytes, speed, time left); B cancels a theme download (launcher 376b895);

## v3.1.2 (2026-11-27)
> **Arch R 3.1.2** If your R36S restarts or freezes on its own, this release may fix it: new official images with Rockchip's BL31 v1.37, plus every freeze fix since 3.1.1.
- [system] release 3.1.2: official images for the R36S family with every update since 3.1.1 and Rockchip's BL31 v1.37, which fixes a rare crash when the memory speed changes at every power on (only a new image brings it);
- [system] release 3.1.2: the AISLPC RG43V PRO and RG52 MINI keep the 3.1.1 Beta 1 image, attached to the 3.1.2 release too; their fixes come by update;

## 20261127.11 (2026-11-27)
- [system] new: Arch R 3.1.2; consoles that reach this update show v3.1.2 in Settings;
- [system] fix: PortMaster recognizes the AISLPC handhelds on the R36S channel too (portmaster 15);

## 20261127.10 (2026-11-27)
- [launcher] fix: the theme store installs large themes such as Solo (70 MB); it refused themes over 25 MB, and big downloads get more time on slow Wi-Fi (launcher 66dc2ec);

## 20261127.9 (2026-11-27)
- [system] fix: compatibility mode (Debian), ports and tools made on dArkOS find an /etc/profile, and the controller mapping is made for them however they start (archr 87);

## 20261127.8 (2026-11-27)
- [system] fix: PortMaster recognizes the RG43V PRO and the RG52 MINI; it took the RG43V PRO for a TrimUI Brick (no analog sticks) and the RG52 MINI for a TrimUI Smart Pro (portmaster 15, RG43V/RG52 channel);

## 20261127.7 (2026-11-27)
- [system] fix: EasyRPG, a game that cannot load no longer crashes RetroArch: it shows the error for a few seconds and goes back to the launcher, and so does the game's own Exit (easyrpg-lr pkgrel 3, archr 86);

## 20261127.6 (2026-11-27)
- [system] fix: out of memory, a port started from PortMaster's menu in Tools is closed before the system services (Wi-Fi, display), like any other game (launcher b2929f4);

## 20261127.5 (2026-11-27)
- [system] fix: the update itself moves a console set to a kernel sleep mode back to the alternative sleep, without waiting for a restart (quirks 2.1-10);

## 20261127.4 (2026-11-27)
- [system] fix: the R36S family no longer offers the kernel sleep modes, which froze the console on the power button until a reset; a console set to one goes back to the alternative sleep (launcher 71647df, quirks 2.1-9);

## 20261127.3 (2026-11-27)
- [system] fix: EasyRPG downloads the RPG Maker 2000/2003 run-time files again (their old address no longer exists); a failed download is retried instead of counting as installed;
- [web] new feature: Solo theme in the Theme store (Alekfull-SOLO by fagnerpc, ArkOS fork by AeolusUX; needs launcher 0.2.0);
- [web] overlay generator: new option to turn on the USB port's power from PB7 (OTG), for R36S boards whose Wi-Fi dongle gets no power;

## 20261127.2 (2026-11-27)
- [system] fix: the in-game screenshot shortcut (L1 + B) no longer holds up the other buttons; a game that uses L1 and B together queued minutes of captures and the power button seemed dead;

## 20261127.1 (2026-11-27)
- [system] fix: PortMaster's own installers install into ports again; the full one filled a small system folder and closed the launcher;
- [launcher] fix: no false warnings about a store theme's images in the log;

## 20261127 (2026-11-27)
- [system] fix: the compatibility mode's Debian runtime now has mount, lsusb, the ALSA and PulseAudio tools, ip, ping, bc, xxd, zip, 7z, fbset and more that port scripts call;

## 20261126.9 (2026-11-26)
- [launcher] fix: Settings show this console's own Samba share name (\\archr-xxxx) instead of \\archr;
- [web] fix: the file sharing page uses the console's own name and signs in as root;

## 20261126.8 (2026-11-26)
- [system] fix: ScummVM no longer crashes at start with the FPS overlay (MangoHud) on;
- [web] fix: the changelog page no longer swaps the newest entries for an older cached copy; it is split into pages;

## 20261126.7 (2026-11-26)
- [system] fix: RTL8188EUS (8188eu) Wi-Fi dongles no longer crash the console when the network's entry expires while connecting;

## 20261126.6 (2026-11-26)
- [launcher] new feature: themes say which launcher they need; the theme store refuses one made for a newer launcher instead of installing it broken (launcher 0.2.0);
- [web] fix: Albedo 1.0.2 needs launcher 0.2.0;

## 20261126.5 (2026-11-26)
- [launcher] new feature: each theme opens with its own view; choosing a theme switches to it;
- [launcher] fix: the Theme options row opens its page (it read Unavailable);

## 20261126.4 (2026-11-26)
- [launcher] fix: themes that tile a small pattern (Albedo's scanlines) draw in one copy; system screens and entering a system no longer stutter;
- [launcher] fix: one press moves the system wheel one step, even after a slow frame;
- [launcher] fix: pictures load what is on screen first;
- [launcher] fix: a selected slider shows its value; the last Settings entry stays above the footer;
- [launcher] new feature: theme frame elements take a tint; app rows use the module id for their pictures;
- [web] new feature: Albedo theme in the Theme store;

## 20261126.3 (2026-11-26)
- [launcher] fix: deleting the last game of a system goes back to the home screen;
- [system] new feature: updates install a new kernel first, alone;
- [system] fix: a PortMaster runtime cut short is detected and downloaded again;

## 20261126.2 (2026-11-26)
- [system] fix: ports that ship their own libreadline (F1 Spirit) no longer break every shell they start;
- [system] new feature: error reports show the free space of the ROMs partition;

## 20261126.1 (2026-11-26)
- [system] fix: ports in the compatibility mode can mount their PortMaster runtimes again (The Binding of Isaac: Rebirth); mount, umount and lsusb were missing;

## 20261126 (2026-11-26)
- [system] fix: the console keeps which update it has across reboots; Settings and error reports no longer fall back to the card image's version until it goes online;
- [web] docs: converting an EmulationStation theme;

## 20261125.21 (2026-11-26)
- [launcher] themes: the game details screen can be laid out freely too (cover, card, screenshot, video, scrolling description, buttons);
- [web] docs: the details screen as a free screen;

## 20261125.20 (2026-11-26)
- [launcher] themes: elements animate when a screen opens and when you move to another item (slide, fade, grow), following Settings › Animations;
- [web] docs: theme element animations;

## 20261125.19 (2026-11-26)
- [launcher] themes: options you pick in Settings › Appearance (colors, art, font size...), themes split into several files, and views built on top of another;
- [web] docs: theme options, include and view inheritance;

## 20261125.18 (2026-11-26)
- [launcher] free theme screens: a video element (the game's video or a system video from the theme), after a short wait, with a picture before it starts; follows the Preview video setting;
- [web] docs: free screens phase 4 (video element);

## 20261125.17 (2026-11-26)
- [launcher] free theme screens: carousels (row, column or tilted wheel, with slide and reflection), cover grids and styled lists, one navigation rule for every theme;
- [web] docs: free screens phase 3 (carousels, wheels, grids, navigation);

## 20261125.16 (2026-11-26)
- [launcher] free theme screens: system logos and images, game cover, screenshot and logo, rating stars and an info card;
- [web] docs: free screens phase 2 (system and game images, stars, info card);

## 20261125.15 (2026-11-25)
- [launcher] new feature: free theme screens: a theme can place every element of the systems and games screens anywhere, in layers, with per-system art, game data, variables and conditions; existing themes unchanged;
- [web] docs: free theme screens in Create themes, with examples and screenshots;

## 20261125.14 (2026-11-25)
- [launcher] new feature: delete a game or a port from the game menu (Y), after a question that lists what goes; saves stay;
- [system] fix: ports in the Debian compatibility mode keep the console's graphics libraries (KPlayer stopped with libgbm.so.1 missing);

## 20261125.13 (2026-11-25)
- [system] new: Game Console R45H/R46H screen (1024x768): a kernel change makes its panel show a picture; restart after the update;
- [web] generator: makes a working overlay for the Game Console R45H/R46H, screen and Wi-Fi included (needs update 20261125.13);

## 20261125.12 (2026-11-25)
- [system] new: SDL3 and the 64-bit libssl 1.1 for ports (Dusklight, Monster Hunter Tri and others built for them);
- [web] docs: theme and module guides match today's launcher (screen sizes up to 1280x720, min_launcher, module release assets, Refresh, review badge);

## 20261125.11 (2026-11-25)
- [system] fix: ports that run in the Debian compatibility mode get the console's controller mapping; their controls could stay unmapped;

## 20261125.10 (2026-11-25)
- [system] fix: ports on the libmali driver (default on the RG43V PRO and RG52 MINI) draw with OpenGL ES; PortMaster and other ports closed at once;

## 20261125.9 (2026-11-25)
- [system] fix: on the RG43V PRO and RG52 MINI, the USB function (file transfer or network) works again after it was turned off once; before, nothing happened until a restart;

## 20261125.8 (2026-11-25)
- [launcher] module store: Refresh (Y) reads each module's release again, so a module whose release was just fixed can be downloaded at once;

## 20261125.7 (2026-11-25)
- [system] the error report of a failed update now carries the end of the update log, so the reason can be found;

## 20261125.6 (2026-11-25)
- [system] fix: ports no longer pick up a PortMaster that another system left in the tools folder; they failed at once with "binary operator expected" or missing PortMaster files;

## 20261125.5 (2026-11-25)
- [system] RG43V PRO / RG52 MINI: Mesa 26.3.1, Vulkan 1.3 and faster Vulkan on the open driver (panfrost); fixes for crashes when a game closes; nothing changes under the default libmali driver;
- [system] RG43V PRO / RG52 MINI: fix the offline update file of 20261125.3, which the console refused as another channel's;

## 20261125.4 (2026-11-25)
- [system] fix: on the R36S Soysauce the controls always come up at boot again; since 20261124.3 the joypad sometimes failed to start and needed several restarts;

## 20261125.3 (2026-11-25)
- [system] new: port compatibility mode — ports made for other handheld systems that need Debian (apt-get, Debian library names) open with a small Debian runtime downloaded once; Settings › System › Port compatibility and a per-port switch in the game menu;
- [system] fix: ports that run "sudo VARIABLE=value command" get the variable, as with the real sudo;
- [system] new: optional AMD FSR 1 upscaling for PSP (PPSSPP), set with psp.upscaler=fsr; off by default;
- [system] new: AI upscaling on the RG43V PRO and RG52 MINI — the NPU enlarges PSP, PS1 and 16-bit console games; Settings › Games and the game menu, per system and per game;
- [launcher] new: AI upscaling (NPU) and port compatibility settings; GPU speed setting finds the RG43V PRO's GPU;

## site (2026-11-25)
- [web] module store: Desempenho e chip 0.4.0 — CPU benchmarks work again from the Store, GPU ceiling up to 650 MHz on the R36S family, RG43V PRO / RG52 MINI support;

## 20261125.2 (2026-11-25)
- [system] the processor no longer idles at 408 MHz, a speed Linux dropped in 2019 for instability; it idles at 600 MHz, and the 1200 and 1296 MHz steps are back;
- [system] the second tier of compressed memory is back on; it was not the cause of the freezes, which came from the 408 MHz idle speed;
- [system] voltages tuned in Performance and chip go back to stock after this update, since the processor table changed; a message says so;
- [web] overlay generator: base device trees with the new processor table; a stock table that stops at 1296 MHz now only turns off the speeds above it;

## 20261125.1 (2026-11-25)
- [system] fix: 32-bit ports that ask SDL for the kmsdrm screen now open, with the 32-bit SDL2 of the 3.1.1 images (consoles on 3.1.0 no longer need to flash for it);

## v3.1.1 (2026-11-25)
> **Arch R 3.1.1** New official images for the R36S family and the first Beta for the AISLPC RG43V PRO and RG52 MINI; consoles that update need not flash.
- [system] release 3.1.1: official images for the R36S family with every update since 3.1.0, faster boot, new 32-bit SDL2 for ports and RetroArch saving its settings on exit;
- [system] release 3.1.1 Beta 1: first Arch R for the AISLPC RG43V PRO and RG52 MINI (RK3562, Linux 7.3, Mali-G52 on libmali), with rumble, stick LEDs and its own update channel; HDMI comes later by update;
- [flasher] new: 1.4.0 lists the AISLPC RG43V PRO and RG52 MINI, sets their boot file instead of an overlay, and can download an image without flashing;
- [web] docs: RG43V PRO and RG52 MINI guide, devices, install, controls, updates and build pages for 3.1.1;
- [web] overlay generator: RK915 Wi-Fi of R36S Ultra X-type clones from the stock DTB; base DTBs of the 3.1.1 kernel;

## 20261125 (2026-11-25)
- [system] new: Arch R 3.1.1; consoles that reach this update show v3.1.1 in Settings (v3.1.1 - Beta 1 on the RG43V PRO and RG52 MINI);
- [launcher] fix: a wide game grid (Tools) no longer keeps reloading its covers while you scroll;
- [launcher] fix: no dark cross through the shadow of round buttons on 1024x768 and 720x720 screens;
- [launcher] new: Information names the RK3562's GPU (Mali-G52 2EE);
- [system] fix: an update file for one chip family is refused by consoles of another;
- [web] overlay generator: the hint for R45H-V22-type boards names the DTB the stock boot.ini loads (gameconsole_linux.dtb, a 1024x768 screen);

## 20261124.3 (2026-11-24)
- [system] fix: random freezes and restarts on the R36S Soysauce, caused by the joypad driver when the rumble motor was not ready at boot;
- [web] fix: DTB generator powers the RK915 Wi-Fi of R36S Ultra X-type clones (pins from the factory DTB);

## 20261124.2 (2026-11-24)
- [system] fix: the install command is back, for ports and scripts that copy their files with it;

## 20261124.1 (2026-11-24)
- [system] fix: the exit shortcut (L1 + Select + Start) closes ports too, and the critical battery and long-suspend power off close them;
- [launcher] FN in a game that saves no state says how to quit it, with the console's exit shortcut;

## 20261124 (2026-11-24)
- [system] fix: random freezes and restarts, even idle: the compressed-memory second tier (zram recompression every 5 min, since 23/11) sometimes corrupted kernel memory; off for now;

## 20261123.6 (2026-11-23)
- [system] fix: backup works again on exFAT ROMs cards when a module (Itch.io) keeps files with ':' in their names (checked on the system partition);

## 20261123.5 (2026-11-23)
- [system] improvement: PSP on Vulkan (Panfrost) is faster: the driver finds each draw's vertex range on the CPU (idea from Zenith); God of War on Vulkan skips one frame in two (same speed, about 40% more frames);

## 20261123.4 (2026-11-23)
- [system] fix: a console whose first boot ran out of space no longer stays on a black screen (sway rebuilds its settings folder);

## 20261123.3 (2026-11-23)
- [system] improvement: faster boot, about 3 s sooner to the menu (GPU driver at the start, game folders only when they change, device settings after the menu when nothing changed);

## 20261123.2 (2026-11-23)
- [system] fix: with libmali the GPU no longer runs at its turbo 650 MHz by default (600 MHz, as with panfrost);

## 20261123.1 (2026-11-23)
- [system] fix: port controls work again when PortMaster's mapper lost its run permission;

## 20261123 (2026-11-23)
- [system] new feature: the GPU can run at its rated 650 MHz, opt-in from the Performance module's GPU ceiling (600 MHz by default);
- [system] fix: the GPU frequency list shows the real rates (the 560 MHz step ran at 480);
- [system] fix: GPU driver error handling backported from newer Linux (out-of-memory games no longer leave the GPU half set up);
- [system] fix: compressed memory packs pages left unread for 5 minutes again, about a quarter smaller;
- [system] fix: sound no longer goes silent until a reboot when the console runs out of memory;

## 20261122.5 (2026-11-22)
- [system] fix: ports built on Debian or Ubuntu (Luanti) find the CA certificates for HTTPS;

## 20261122.4 (2026-11-22)
- [launcher] new feature: Settings › System › Performance gathers the CPU governor, turbo and the memory settings;
- [launcher] fix: Information shows compressed memory and RAM Plus on their own lines;

## 20261122.3 (2026-11-22)
- [system] fix: a big second card no longer holds the boot for minutes;
- [system] new feature: /roms2 points at the second card, for ports written for ArkOS;

## 20261122.2 (2026-11-22)
- [launcher] new feature: Settings › System › During a game, to stop Wi-Fi, Bluetooth, network sharing or SSH while a game runs;
- [system] new feature: compressed memory from 512 MB to 2 GB (1 GB by default) and RAM Plus, extra memory on the card;
- [system] fix: a game that brings memory to a stall is closed with a notice instead of the console restarting;
- [system] fix: PPSSPP with Vulkan chosen no longer falls back to OpenGL after a failed start;

## 20261122.1 (2026-11-22)
- [system] fix: an update on weak Wi-Fi keeps downloading while it still moves, instead of giving up after three drops;

## 20261122 (2026-11-22)
- [system] fix: the console wakes from sleep with the power button even while a game is busy;

## 20261121.2 (2026-11-21)
- [system] fix: a USB Wi-Fi dongle (RTL8723BU) sending garbage no longer freezes and restarts the console;

## 20261121.1 (2026-11-21)
- [launcher] new feature: Settings › Launcher (resync games, remove missing games, show empty systems, clear cover cache, open on at power on, hidden systems, recent games, restart, restore settings, log, version);

## 20261121 (2026-11-21)
- [system] fix: PortMaster's full installer no longer ends with an error (its EmulationStation restart now succeeds);

## 20261120.1 (2026-11-20)
- [system] fix: on Panfrost, ports that bundle gl4es run on Mesa's own OpenGL (issue #65, thanks JoseskVolpe);
- [launcher] new feature: a port that runs only on libmali (Billy Frontier) offers to switch the GPU driver when opened on Panfrost;

## 20261120 (2026-11-20)
- [launcher] fix: the per-system "Auto save" option is now "Continue where you left"; it only chooses whether a game starts from the state saved on exit;
- [web] fix: launcher docs describe "Continue where you left" and no longer say Resume needs it;

## 20261119.11 (2026-11-20)
- [system] fix: DuckStation no longer closes a few seconds into a game when Vulkan is picked (runs on OpenGL);
- [system] fix: GTA III closing normally no longer counts as a failure in error reports;
- [system] fix: a file left in the system by a port no longer blocks updates (set aside in .config/archr-update-moved);
- [system] fix: an RTL8723BU dongle that keeps dropping off a loose hub or OTG adapter no longer crashes the console;
- [system] fix: an RTL8188EU dongle that drops off while connecting no longer crashes the console;
- [system] fix: Cuphead and other ports started with setsid --fork --wait no longer close at once;
- [system] fix: an error report is no longer sent twice when the server answer is lost;
- [system] fix: an RTL8188EU dongle rejoining the network after sleep no longer crashes the console;
- [system] fix: a game closed with the exit shortcut no longer counts as out of memory because of an earlier game;
- [system] fix: an update from a file installs on a console whose clock went back to an old date;
- [system] fix: PPSSPP no longer offers Vulkan where it cannot start (picking it closed the game);

## 20261119.10 (2026-11-19)
- [system] fix: Kodi ports built for ROCKNIX no longer stop on a missing liblcms2.so.2 (shared lcms2 library);
- [system] fix: TrackWerk and KOReader closing normally no longer send error reports;

## 20261119.9 (2026-11-19)
- [system] fix DuckStation closing seconds into every game on panfrost (PanVK only for its Vulkan renderer); its errors reach the error report;
- [system] fix GPU mode flipping every few seconds while playing on the charger (R36S and clones);

## 20261119.8 (2026-11-19)
- [system] flock waits with -w (Cuphead, Wonder Boy); flock and ionice now come from util-linux;
- [system] German and Chinese messages for port runtimes, save sync conflicts and the MangoHud key;

## 20261119.7 (2026-11-19)
- [system] ports made for dArkOS/ArkOS find maxperf, normperf, perfmax, perfnorm, show_splash.sh and lspci (Jedi Outcast, XFCE desktop);
- [launcher] fix game menu values cut short when their label is short;

## 20261119.6 (2026-11-19)
- [system] faster standalone PSP: four PPSSPP settings back to PPSSPP's defaults (once; your own values stay);
- [launcher] game menu shows (RetroArch) or (standalone) next to the core on systems with both;

## 20261119.5 (2026-11-19)
- [system] fix GBA games on Mednafen closing after a few seconds when no gba_bios.bin is in the BIOS folder;

## 20261119.4 (2026-11-19)
- [system] new feature: CPU and GPU voltages for modules, from the next boot, with a watchdog over the whole boot and the stock voltages back after two hangs;
- [launcher] new feature: Modules row in the library, after Tools, with the modules that have a page;
- [launcher] new feature: Performance and chip 0.3.0 gets a Voltages and overclock page (12.5 mV steps, new 1200 and 1296 MHz CPU steps);
- [launcher] new feature: module pages can have a side panel, rows that open another page and rows the module fills live;

## 20261119.3 (2026-11-19)
- [launcher] fix: System information > Graphics shows the screen's resolution (640 × 480, not the double-buffered 640 × 960);

## 20261119.2 (2026-11-19)
- [launcher] fix: System information follows Ellegance's style, its detail pages included;

## 20261119.1 (2026-11-19)
- [launcher] new feature: Ellegance is the main theme (consoles that never chose a theme open in it);
- [launcher] fix: every Settings page in Ellegance's style (updates, achievements, stores, module pages, controller test, RetroArch import, BIOS and others);

## 20261119 (2026-11-19)
- [launcher] new feature: Saturation in Settings > Sound and display > Picture (0% to 200%);
- [system] new feature: screen saturation through the display controller's BCSH block (kernel), applied in menus, games and ports;

## 20261118.17 (2026-11-18)
- [system] fix: SSH never started and retried every 2 s when the host key folder was missing;

## 20261118.16 (2026-11-18)
- [launcher] new feature: German and Simplified Chinese languages;

## 20261118.15 (2026-11-18)
- [system] fix: save sync only writes inside the ROMs folder, whatever names the shared folder lists;

## 20261118.14 (2026-11-18)
- [launcher] new feature: Settings > System > Save sync (PC folder or rclone cloud, at boot and after games, conflict choice);
- [system] new feature: archr-savesync, three-way save sync that never deletes; conflicts kept in SaveSync/conflitos;

## 20261118.13 (2026-11-18)
- [system] fix: black screen at boot on some clones (HDMI check took the display from sway);
- [system] fix: archr-gamma failed and sent an error report at every boot since 20261118.11;

## 20261118.12 (2026-11-18)
- [launcher] fix: Settings > Sound and display > Picture redone as designed (preview, panel card, restore, save and undo);

## 20261118.11 (2026-11-18)
- [launcher] new feature: Settings > Sound and display > Picture, panel gamma and colour temperature;
- [system] new feature: gamma table on the RK3326 display controller, held by archr-gamma in menus, games and ports;

## 20261118.10 (2026-11-18)
- [system] fix PSP games set to Vulkan closing at once when the system SDL cannot draw Vulkan windows: they open in OpenGL;

## 20261118.9 (2026-11-18)
- [system] fix the CPU Turbo switch ignored in games: with it off, games ran at 1512 MHz anyway; now up to 1416 MHz unless it is on;
- [system] new feature: CPU and GPU ceilings for every game, kept after a restart (archr-perf-limits);
- [launcher] new feature: modules API, perf-limits permission (CPU and GPU ceilings, GPU benchmark);
- [web] docs: modules, the perf-limits permission;

## 20261118.8 (2026-11-18)
- [system] fix PSP games about 5x slower since 20261117.6: PPSSPP back to 1.20.2 (1.20.4 ran God of War at ~20% speed), Vulkan kept;
- [system] fix PPSSPP settings changed in PPSSPP itself being reset when a game starts from the menu; only what is set in Arch R for the system or the game is applied;
- [web] new FAQ entry: changing PPSSPP settings (frame skip, buffer effects) per system or per game;
- [web] docs: recovery mode (hold Vol- at power on) to reach the card from a PC without taking it out;

## 20261118.7 (2026-11-18)
- [system] fix a console left asleep on battery powering off at minimum speed: the menu was killed before it saved its data, and the next boot sent a false abrupt-boot report;

## 20261118.6 (2026-11-18)
- [system] fix: when a game or port runs out of memory, the game is closed and the menu stays (the compositor and launcher are protected from the OOM killer; 512 MB consoles went to a black screen);

## v3.1.0 (2026-11-18)
> **Arch R 3.1.0** Vulkan on the Mali-G31, Bluetooth, faster memory and a theme API that changes every screen, in new official images; consoles that update need not flash.
- [system] release 3.1.0: official images with every update since 3.0.3; Vulkan on the Mali-G31 (PanVK, with the Panfrost driver), Bluetooth, RAM at 528 MHz, Ellegance and theme API 3.1;
- [web] docs: theme API 3.1, module API 4 (apps), Porting to Arch R and AI skills (archr-launcher-dev, archr-ports-dev) for 3.1.0;
- [web] overlay generator: base DTBs of the 3.1.0 kernel (Soy Sauce card slots at 3.3 V); offline edition regenerated;

## 20261118.5 (2026-11-18)
- [system] fix: a console with nothing left to install shows the newest update as its version (a new image showed the date it was built);
- [system] new: Arch R 3.1.0; consoles that reach this update show v3.1.0 in Settings;

## 20261118.4 (2026-11-18)
- [launcher] fix: Settings show the release the console has reached and the update it is on (v3.0.3 · 20261118.4), and follow an update made while the launcher is open;

## 20261118.3 (2026-11-18)
- [system] fix: when the console froze or lost power, the error report carries that boot's own journal (a wrong clock made it pick an older boot);
- [web] docs: AI skills page covers the ports skill (archr-ports-dev), and Porting to Arch R links to it;
- [web] fix: no icons in the docs sidebar, and one chevron on Docs and Tools in the sidebar;

## 20261118.2 (2026-11-18)
- [system] fix: Soy Sauce card slots run at high speed with 3.3 V, as the stock system, so cards the second slot (TF2) could not read work (#59);

## 20261118.1 (2026-11-18)
- [system] fix: error reports keep the audio (PipeWire) log lines, which were taken for passwords and removed;

## 20261118 (2026-11-18)
- [system] fix PlayStation, GBA (gpsp) and DS (DeSmuME) games closing at once on the 32-bit cores after update 20261117.6 (missing 32-bit libfribidi);
- [system] fix a 32-bit core with the Vulkan renderer: it opens in OpenGL, and its video filters load from the 32-bit folder;

## 20261117.6 (2026-11-17)
> **Vulkan on the GPU** With the Panfrost driver, emulators and ports can now run in Vulkan through Mesa's PanVK, chosen per system. The Ellegance theme and the 3.1 theme API arrive with it.
- [system] new feature: Vulkan through PanVK with the Panfrost driver, turned on per system in Settings › Games › Renderer;
- [launcher] new feature: the Ellegance theme;
- [launcher] new feature: theme API 3.1, so a theme can lay out every screen, Settings included;
- [launcher] change: choosing a theme applies the whole theme;
- [system] change: PPSSPP 1.20.4, with frame skip 2 by default;
- [system] fix: texture shaders no longer freeze the console in PPSSPP with Vulkan;
- [launcher] fix: ScreenScraper sign-in asks for the user name, not the e-mail, and the account row signs out;
- [system] fix: Settings › Updates shows the installed update after an update made over SSH;
- [launcher] fix: a game without art shows its console in the home screen and in its details;

## 20261117.5 (2026-11-17)
- [launcher] fix modules that failed once never starting again until a restart;
- [web] new feature: docs for the 3.1 theme API, port development and Vulkan;

## 20261117.4 (2026-11-17)
- [system] fix the first boot on a slow card stopping the system start-up halfway;

## 20261117.3 (2026-11-17)
- [system] fix: DoubleCherryGB no longer crashes on a game with a save state from another Game Boy core; it refuses the state;
- [system] fix: an updated RetroArch core is used by the next game instead of after a restart;
- [web] new feature: support page with Pix (QR code and copy button) and Ko-fi; the support popup now leads to it;
- [web] the top menu groups its links under Docs and Tools;

## 20261117.2 (2026-11-17)
- [system] fix: R36S Soy Sauce with a card in each slot at start: the slots now come up one at a time on their shared power line, so the system card in TF1 always reaches full speed;

## 20261117.1 (2026-11-17)
- [system] fix: R36S Soy Sauce card slots take their clock from the 50% duty divider like the stock firmware; a card in TF2 no longer re-initialises in a loop;

## 20261117 (2026-11-17)
- [system] fix: turning Wi-Fi off no longer sends a false error report (the Wi-Fi service had 1 s to stop and needs a little more);
- [system] fix: putting in a card with several partitions no longer sends a false error report;

## 20261116.15 (2026-11-16)
- [system] R36S Soy Sauce: the TF2 slot sees cards going in and out, like the stock firmware;

## 20261116.14 (2026-11-16)
- [system] the memory switch to 528 MHz waits for the screen and happens in the vertical blank;
- [system] a game that uses up the memory is closed instead of the console freezing for minutes;

## 20261116.13 (2026-11-16)
- [system] fix freezes and restarts under low memory on consoles with an RTL8188EU Wi-Fi dongle;

## 20261116.12 (2026-11-16)
- [system] new feature: the kernel runs the RAM at 528 MHz (it stayed at 332 MHz from the factory RAM firmware);

## 20261116.11 (2026-11-16)
- [system] fix ports without controls when PortMaster's own tools lost their execute bit;

## 20261116.10 (2026-11-16)
- [launcher] fix Start store shortcuts: same update badge as system Updates;
- [launcher] new feature: notification when theme or module updates are found;

## 20261116.9 (2026-11-16)
- [launcher] new feature: Bluetooth button on Start; Wi-Fi and Bluetooth only with an adapter; network and IP caption; Bluetooth icon in the top bar;
- [system] fix ports made for dArkOS/ArkOS: forced kmsdrm falls back, Debian library paths, oga_events, runtimes downloaded on launch;
- [system] new feature: a notification says why a port failed (game files, internet, port crash);

## 20261116.8 (2026-11-16)
- [system] fix Bluetooth pairing with a device already in the list;
- [system] Bluetooth name shows the console model (R36S Arch R);

## 20261116.7 (2026-11-16)
- [system] fix Bluetooth: no adapter was ever registered (L2CAP getsockopt broken in kernel 6.12.114);
- [system] new feature: a frozen console restarts and records the cause (lockup detectors);

## 20261116.6 (2026-11-16)
- [launcher] fix System Info: RAM clock under Memory, ROMs partition on the Storage card;

## 20261116.5 (2026-11-16)
- [system] fix GPU kernel panic on libmali: the GPU power domain stays on;

## 20261116.4 (2026-11-16)
- [launcher] new feature: notifications in a top corner (Appearance › Notifications);
- [launcher] new feature: settings with many values open a list with A, grouped when long (#57);

## 20261116.3 (2026-11-16)
- [system] fix music player showing an error when closed with the exit shortcut;
- [web] docs: the exit shortcut (L1 + SELECT + START) closes ports and the music player too;

## 20261116.2 (2026-11-16)
- [system] fix Samba from Windows: Windows signs in as root with the system password (it refused guests);
- [system] fix simple HTTP server: the browser asks again after a wrong password, uploads up to 4 GB;
- [web] docs: Samba and HTTP server sign in (root and the system password);

## 20261116.1 (2026-11-16)
- [system] fix the console settings file being set aside as broken when read while it is written at start;
- [system] fix R36S Clone headphone jack read the wrong way round;
- [web] fix overlay generator: R36S Clone boards with the speaker on the codec output get the simple sound card by default (#57);
- [web] new feature: overlay generator option Force amplified audio (AMP), and every option described by its symptom;

## 20261116 (2026-11-16)
- [system] fix error reports: a compressed kernel crash record now arrives as text;

## v3.0.3 (2026-11-15)
- [system] release 3.0.3: official images with every update since 3.0.2, and a first start with the wrong date no longer leaves the console unable to update;
- [web] docs: what to do when updates fail with "Check network" while the network works (consoles flashed with 3.0.2 or earlier);

## 20261115.5 (2026-11-15)
- [launcher] new feature: Settings › Sound and display › Mute (audio.mute); a volume step turns it off;
- [system] fix the speaker coming back muted after a restart: archr-levels applies the user's mute when the sink appears (a stray WirePlumber mute no longer survives the boot);
- [launcher] Date and time is now a page of fields (day, month, year, hour, minute) changed with L/R, then Apply, instead of a typed timestamp;

## 20261115.4 (2026-11-15)
- [system] fix Wi-Fi joins failing with "No Agent registered" since 20261115.1: iwd could not watch its state folder through the /var/lib/iwd link (iwd 3.12-6);
- [launcher] new feature: Settings › Region and language › Date and time, to set the clock by hand;
- [system] fix updates failing for good when the first boot had the wrong date: the Arch R key is loaded when missing (pacman-init, archr-update), and a wrong date is reported instead of a network error;

## 20261115.3 (2026-11-15)
- [system] fix J2ME games (FreeJ2ME): the Java runtime now installs once on the card instead of downloading on every launch and filling the system partition;
- [web] overlay generator: the console's own processor table is also offered when it goes higher than ours (R36S boards up to 1512/1608 MHz at the stock voltage);
- [web] fix the offline overlay generator lagging behind the online one; the site build now refuses an out-of-date offline bundle;
- [web] overlay generator: a third processor choice, Safe, caps the CPU at 1296 MHz for weak chips that freeze at 1416 MHz (R36S V22 rev 2534 did not start at all);

## 20261115.2 (2026-11-15)
- [launcher] new feature: controller tester and stick calibration in Settings › Controls (hold Y to calibrate); a calibration never sets a stick below its factory scale;
- [system] fix volume coming back at maximum after a restart (WirePlumber recreated the speaker node without its volume);
- [system] fix Wi-Fi adapters that refuse the first attempt (wifictl waits for iwd's retry) and a garbled first name in the network list;
- [system] fix ports copied by hand failing with "Permission denied" (programs get the execute bit);
- [system] error reports of a freeze carry the end of that boot (persistent journal, 8 MB);

## 20261115.1 (2026-11-15)
- [system] fix saved Wi-Fi networks lost on restart (iwd state now on the card); thanks @marianomd for the fix (#53);

## 20261115 (2026-11-15)
- [launcher] fix modules timing out at start on a slow CPU profile (initialize now gets 10 s);

## 20261114.10 (2026-11-14)
- [system] fix: Tools you add to /storage/.config/modules (script and gamelist entry) stay after a restart; only built-in Tools are refreshed (#54);
- [web] docs: how to add your own Tool in the launcher guide;

## 20261114.9 (2026-11-14)
- [system] fix: a reset while the controller settings were being saved no longer stops every later start (the damaged file is set aside and rebuilt);

## 20261114.8 (2026-11-14)
- [system] fix: apps and ports that use the DejaVu fonts show their text again (GameStoreBR opened without letters);

## 20261114.7 (2026-11-14)
- [system] fix: error reports no longer flag X-Moto's first run as a failure;
- [web] new feature: overlay generator offers the console's own processor speed (stock DTB) for consoles that restart or freeze; ArchR speed stays the default;

## 20261114.6 (2026-11-14)
- [system] fix: Python apps and PySDL2 ports find system libraries again (GameStoreBR stopped with "could not find any library for SDL2");

## 20261114.5 (2026-11-14)
- [system] new feature: a frozen console restarts on its own after 30 s and reports it at the next start;
- [system] fix random freezes on the R36S Soysauce: SD card powered as the board expects;
- [launcher] fix coming back to the last game after a restart: only after leaving a game;
- [launcher] new feature: Start opens the Start Menu inside a game list;
- [launcher] fix pages opened from the Start Menu not going back to it;
- [system] fix God of War on PSP: about 17-19 fps instead of 7-8;
- [system] fix the volume coming back at half after starting at the lowest level;
- [flasher] flasher 1.3.10: portable Windows build, and the overlay skip option says what it does;

## 20261114.4 (2026-11-14)
- [launcher] fix leaving the game switcher going to the first system instead of the last game;
- [launcher] fix the theme store d-pad changing tabs instead of moving across the grid;
- [system] fix A and B swapped in the File Manager;

## 20261114.3 (2026-11-14)
- [launcher] fix games copied from a PC not showing up until something was downloaded on the console;

## 20261114.2 (2026-11-14)
- [system] fix the battery reading 0% after a charge taken with the console off;
- [system] fix the battery draining while the console is off;

## 20261114.1 (2026-11-14)
- [system] fix arcade games in .7z: they open in FinalBurn Neo, MAME 2003-Plus reads only .zip;
- [system] fix error reports for Weston-runtime ports that run fine;
- [system] fix controls in older PortMaster ports that use oga_controls;
- [system] fix unified storage, refused since the move to mergerfs;
- [system] fix empty error reports when the console is turned off right after one is made;
- [system] fix Solarus games from PortMaster: physfs added, system LuaJIT used;
- [system] fix 32-bit GameMaker ports that do not bring libzip;

## 20261114 (2026-11-14)
- [system] fix a port deleted without restarting leaving its save folder mounted, breaking the next port that uses the same place (Sword of Jade);

## 20261113.12 (2026-11-13)
- [launcher] fix the launcher not coming back when the screen stays off after the UI restarts; sway is restarted;
- [launcher] fix module covers in SVG (PortMaster, NFS, file manager, m8c, rclone backup) not showing;

## 20261113.11 (2026-11-13)
- [system] fix error reports sent for GameMaker ports that run fine (optional sound module probe) and for the NextOS splash screen;
- [web] new page: arch-r.io/update explains how to update over the network or from the card, and lists every offline update to download with its size, SHA-256 and notes;

## 20261113.10 (2026-11-13)
- [system] ports on PortMaster's Weston runtime that show a message first (unpacking on the first run) no longer stay on it: the game shows;

## 20261113.9 (2026-11-13)
- [system] ports that use gl4es (Perfect Dark and others) no longer crash at start with MangoHud on;

## 20261113.8 (2026-11-13)
- [system] MangoHud shows in PlayStation games and other 32-bit programs on the Panfrost driver;
- [system] the MangoHud shortcut says when the Panfrost driver is needed or MangoHud is off;
- [system] on-screen notices show their text once instead of twice;
- [launcher] new feature: favorites first in each system's list (list menu, Y);

## v3.0.2 (2026-11-13)
- [system] new release: Arch R 3.0.2 images (official), with every update since 3.0.1 and update from the card from the first boot;

## 20261113.7 (2026-11-13)
- [system] fix a launcher-only update leaving its session unit stale until a restart (systemd is reloaded now);

## 20261113.6 (2026-11-13)
- [launcher] fix game scraping (ScreenScraper) without the project's login: the launcher updates 20261113.4 and .5 were built without it;

## 20261113.5 (2026-11-13)
- [system] new feature: update without network: download archr-update.tar on a phone or computer, copy it to roms/update/ on the card and install it from Settings › System › Updates; it is checked against Arch R's signature first;
- [launcher] new feature: Update from the card on the Updates page, with the file's What's new and a confirmation;

## 20261113.4 (2026-11-13)
- [launcher] new feature: send the last diagnostic report to the developers from Settings › System › Diagnostics (it asks first), and see this console's ID in Error reports;
- [system] new feature: every console has a stable ID taken from its hardware, carried in its error reports so reports from one console can be told apart;
- [web] error reports now accept the console ID in their name and the full diagnostic report (.zip, up to 5 MB);

## 20261113.3 (2026-11-13)
- [system] fix PortMaster ports printing "tasksetter: No such file or directory" on start (FEZ and other older ports);
- [system] fix false error reports for GameMaker ports waiting for the user's game files and for Unity games' offline analytics message;

## 20261113.2 (2026-11-13)
- [system] fix system files that only a new image could update (controller setup, CPU speed settings, R36S Clone headphone switch, boot trace): updates now bring them too, so fewer fixes need a reflash;

## 20261113.1 (2026-11-13)
- [system] fix updates failing on weak Wi-Fi: a dropped or stalled download is tried again, up to three times, and resumes where it stopped;

## 20261113 (2026-11-13)
- [system] fix memory leak: each game or app opened left about 4 MB of video memory behind until reboot;

## 20261112.6 (2026-11-12)
- [system] fix 32-bit GameMaker ports that need OpenSSL 1.1 (Climb and others on gmloader): they closed at once with "wrong ELF class";

## 20261112.5 (2026-11-12)
- [system] fix Wi-Fi after a restart: a failed first connect is retried within seconds instead of leaving the console offline for up to 30 minutes;
- [launcher] fix the screen not coming up after a restart (seen once after a GPU driver switch): the session now brings the display back;
- [launcher] new feature: ports that need the panfrost GPU driver (Bugdom, BZFlag, A7Xpg) ask to switch the driver and restart instead of closing with an error;
- [system] fix ports that use gl4es drawing nothing on the panfrost driver;

## 20261112.4 (2026-11-12)
- [system] fix ports that need libfribidi (Aleph One: Marathon 1, 2 and Infinity): the shared library is now installed;

## 20261112.3 (2026-11-12)
- [system] fix ports on PortMaster's Weston package (Alex the Allegator and ~75 more): they now open, and the launcher comes back instead of a black screen;

## 20261112.2 (2026-11-12)
- [system] error reports: quitting a port that prints a stack trace on exit (Carmageddon) no longer sends a report;

## 20261112.1 (2026-11-12)
- [system] fix 0% on a full battery: the gauge now calibrates to full when an external charger holds the pack full (R36S and clones);
- [system] error reports: the game file's size, space on the card and first bytes;

## 20261112 (2026-11-12)
- [system] fix N64 games kept in a .7z not opening with the standalone emulator ("not a valid ROM image");
- [system] error reports: a game's command line stays whole; no report for PICO-8 before its program is copied in, nor for a screen that comes a few seconds late at boot;
- [web] overlay generator: fix the black screen on R36S Soysauce Y3506 V06 (2026 boards), whose new panel stayed in standby; generate the overlay again;

## 20261111.3 (2026-11-11)
- [system] error reports: a port that writes its own log (NextOS ports and many others) sends the error lines from it; a port's report no longer loses everything after a line like SCRIPT_DIR="$(cd ... && pwd)";
- [system] NextOS ports: opening one before its APK is in place no longer sends an error report;
- [web] PortMaster docs: NextOS Universal Ports, how to add their catalogue;
- [web] PortMaster docs: the NextOS catalogue checked library by library (42 packages, 32-bit included);

## 20261111.2 (2026-11-11)
- [system] fix Dreamcast, Atomiswave and Naomi discs in a .zip or .7z named after the archive (Hero.zip holding Hero.chd) closing at once;
- [web] overlay generator: R36S clones keep the amplified sound card by default again; the switch to the simple card in 20261111 also moved boards whose speaker works on the amplified one (#51, #43); the V20 2551 uses Force simple audio routing, now in the docs;

## 20261111.1 (2026-11-11)
- [system] new feature: Dreamcast, Atomiswave and Naomi discs kept in a .zip or .7z (GDI, CDI, CHD or CUE) play; the console extracts the disc once, with a "Preparing the disc" message, and opens it right away the next times;
- [system] fix the 7z command in the terminal ("cannot find the code that works with archives");
- [system] fix error reports counting a core's unknown option ("Invalid value") as the cause of a failure;
- [web] new page: changelog;

## 20261111 (2026-11-11)
- [system] fix the Wi-Fi service (iwd) crashing when a USB Wi-Fi adapter drops while it is being set up (RTL8188EU on the Soysauce);
- [system] error reports no longer sent for answers: save and exit with no game open, an emulator that saves no state, an update refused for low battery or no network;
- [system] game error reports carry RetroArch's own error lines ("Failed to load content");
- [web] overlay generator: fix audio on R36S V20 2551 clones; boards with the speaker on the RK817 class-D output get the simple sound card by default;

## 20261110.9 (2026-11-10)
- [launcher] new feature: search in a system's list (Y › Search in list), ignoring accents and case, games inside folders included;
- [launcher] new feature: folders in a system's list (Y › Show folders, per system, off by default), with the number of games in each;

## 20261110.8 (2026-11-10)
- [system] R36S Clone: the headphone change of 20261110.7 is withdrawn until it is checked on a real board;

## 20261110.7 (2026-11-10)
- [system] R36S Clone (boards with an external speaker amplifier): headphones turn the speaker off;

## 20261110.6 (2026-11-10)
- [system] fix ports kept on the second microSD card not finding their own files;

## 20261110.5 (2026-11-10)
- [system] error reports cover PortMaster ports: name and version, error lines, the port's log, runtimes and missing libraries;

## 20261110.4 (2026-11-10)
- [system] new feature: anonymous error reports when a game, an app or the system fails; only with internet, the same error once, at most 10 a day; off or last report in Settings › System › Error reports;
- [web] new: the endpoint that receives the consoles' error reports;

## 20261110.3 (2026-11-10)
- [launcher] new feature: Theme store and Module store shortcuts in the Start menu, with the number of pending updates;
- [launcher] new feature: Settings › Appearance › Start shortcuts, to show, hide, move or add each shortcut;

## 20261110.2 (2026-11-10)
- [system] RetroArch: one menu (RGUI) from Tools and from games;
- [system] RetroArch: hotkeys and settings changed in its menu are kept between games;
- [launcher] Import from RetroArch also brings shaders and overlays;

## 20261110.1 (2026-11-10)
- [launcher] Ports list shows the cover, description and year of games installed by PortMaster;
- [launcher] itch.io: QR code to the game's page, updates of installed games keeping saves, downloads that resume after losing the network;

## 20261110 (2026-11-10)
- [system] fix ports copied from a PC failing when PortMaster was never opened ("control.txt: No such file or directory");
- [system] fix ScummVM logging "invalid regular expression" on each game start;

## 20261109.4 (2026-11-09)
- [launcher] new feature: module apps, with their own item in the main list and screens drawn in the theme;
- [launcher] new feature: itch.io app in the Module store: homebrew for Game Boy, GBC, GBA, NES, Mega Drive and PICO-8, and itch.io games that run through PortMaster;
- [system] PortMaster: module apps install ports through PortMaster's own installer, never over a port you have;

## 20261109.3 (2026-11-09)
- [launcher] new feature: Appearance › your own text and background colours, text-only button hints, a background picture per system;
- [web] overlay generator: new panel listing where the stock DTB differs from the Arch R base, keeping either value per item;

## 20261109.2 (2026-11-09)
- [launcher] new feature: Appearance › bold font, battery percentage on or off, box art off or resized, the selected game's picture behind the switcher;

## 20261109.1 (2026-11-09)
- [launcher] Quick menu: Sleep, Restart and Power off grouped under one divider;

## 20261109 (2026-11-09)
- [launcher] Ports list shows only each port's launch script, without helper scripts or duplicates;
- [launcher] fix games copied into a folder inside a system (gba/RPGs/) not showing up;
- [launcher] after a game, back to the list and the game you played;
- [launcher] new feature: hide systems from the list (Y › Hide system) and show them again;
- [launcher] new feature: remove a game from Recently played;

## 20261108.1 (2026-11-08)
- [launcher] Settings › Information shows the battery voltage and current on the R36S;
- [web] overlay generator: fix the R36S clone blue power LED pin (generate mipi-panel.dtbo again);
- [web] overlay generator: new option to swap A and B (ABs);

## v3.0.1 (2026-11-08)
- [system] fix R36S clones (V20, G80CA) not starting with the clone image: no LED, no screen (#51);
- [system] fix the first boot hanging after resizing the card; the resize log is written at every step;
- [system] fix the battery guard powering off a console in use at around 40%;
- [system] fix the battery reading 0% on a charged pack (#50);
- [system] lower power at idle on the menu: CPU busy 16% → 5%;
- [system] fix Wi-Fi not reconnecting after switching it off and on; Wi-Fi switched off stays off after a reboot;
- [system] Wi-Fi: no roaming scans every few seconds with band-steering routers;
- [system] updates: only the Stable channel is offered, the progress bar moves, downloaded packages are removed;
- [system] system partition grows from 4.5 GB to 6 GB; 32 GB cards recommended;
- [system] new: Sega Saturn on yabasanshiro-pirry 1.6.2, tuned for the RK3326;
- [system] the diagnostic report lists the network addresses again;
- [launcher] new feature: layouts for square (720x720) and small (480x320) screens; no text smaller than 10 pixels;
- [launcher] fix B on a module page opened from the Start menu;
- [flasher] 1.3.9: an image for the other console variant (Original or Clone) is refused;
- [web] overlay generator: fix the offline script on Windows (device tree paths);
- [web] overlay generator: keep the built-in Wi-Fi chip powered on the R36S V30;

## v3.0 (2026-11-05)
- [launcher] new: archr-launcher replaces EmulationStation, in Rust with SDL2 for 640x480: games, settings, updates, scraping, netplay, RetroAchievements, Moonlight;
- [launcher] new feature: themes (Grafite by default, Praia and Retro in the Theme store) that can change colours, fonts, icons, sounds and layouts;
- [launcher] new feature: modules (Start widgets, menu items, settings pages), sandboxed, from a signed Module store;
- [launcher] new feature: per-system emulator, core, aspect ratio, filter and autosave; BIOS check and free BIOS install (PlayStation, MSX);
- [launcher] languages: English, Brazilian Portuguese, Spanish and Russian;
- [system] new feature: ROMs on an exFAT partition (ARCHR_ROMS) that Windows, macOS and Linux open as a normal drive (#37);
- [system] new feature: save and exit with a tap on FN, game switcher, resume the last game at power on;
- [system] new feature: battery guard: warning at 10%, the game saved before powering off at 3%;
- [system] new feature: the backup includes saves and save states; a restore never overwrites a newer save;
- [system] new feature: diagnostic report with FN + L1 + R1 held 3 seconds, saved to roms/relatorios;
- [system] new feature: internet from a PC over the USB cable; USB Wi-Fi and Bluetooth adapter advisor;
- [system] N64 at full speed by default: standalone Mupen64Plus with GLideN64's performance profile;
- [system] Linux 6.12.114 with kernel fixes adapted from ROCKNIX, faster boot, Mesa 26.2.5;
- [system] fix volume starting at 100% after boot (#39);
- [system] fix the R36S Clone speaker staying silent after unplugging headphones (#35);
- [system] fix A/B swapped and Start/Select mixed up in RetroArch on GO-Super and Soysauce pads (#40);
- [system] fix Wi-Fi networks with a dot or space in the name, hidden networks and WPA2/WPA3 transition networks (#19);
