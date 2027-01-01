# 2026-12-31 [v0.0.0-build8]
Happy New Years!
- Added rating popup
- Added combo popup
- Added timer visual
- Added botplay
- Added miss sfx
- Added italics to colors list
- Added ghost tapping logic ( aka penalty for hitting when there are no notes; it's named rather poorly if ghost tapping is the lack of that)
- Added pausing
- Added audio seeking (being able to skip forward or backward during songs)
- Added support for alt animations
- Added the logic for camera events and animation events
- Changed hp gain from sicks on regular timings from 5 to 4
- Changed receptor behaviour on midscroll
- Fixed downscroll visuals
- Other minor bug fixes
- Note timings now recorded for future things
- Exported a few functions and variables to move them to events.js instead, to allow easier modding
- Upgraded kaplay version from alpha 27.1 to 28

# 2026-12-18 [v0.0.0-build7]
- Added setting to block/allow special song events in freeplay
- Added FPS counter logic + visuals
- Added grade and combo rank logic
- Added song intro
- Changed countdown to align with BPM
- Changed how idle animations interact with BPM
- Bug fixes
  - Receptors not rendering properly
  - Player not animating properly
  - Note positions not updating correctly
  - Note splashes freezing on the first frame for lane 0

# 2026-12-01 [v0.0.0-build6]
- Added autoplay option for dialogue (skips after 1s)
- Added support for styling buttons
- Fixed a bug for choices
- Added a backlog for dialogue
- Added support to animate visual novel sprites
- Added high scores for songs
- Edited how saves work
- Added overlays to receptors given the setting
- Added option to set dialogue triggers in the middle with a delay
- Deleted feature that became useless because of changes while rewriting the old engine: currentChapter
  - Current chapter was supposed to show a graphic for completing a chapter and keeping track of what week the player was on, though that way was unreliable
- Added ability to give transitions to backgrounds
  - Current transitions are "fadeIn" and "fadeOut"
 - Added ability to add full screen images during dialogue "CGs"
 - Added feature to remove the current background by setting background in the JSON to "null"
 - Added ability to color text in dialogue
 - Added ability to replace text with variables
 - Added ability to jump to a line id with choices
 - Added support for mixes
 - Added rebinding keybinds
 - Added hp gain to holding long notes
 - Added function replaceNames to easily group characters under the same type for naming conventions (eg pico-nervous becomes pico) like grabbing audio

# 2026-11-22 [v0.0.0-build5]
- Added receptor rendering
- Made edits to how BPM changing works
- Added sprite animation
- Added the camera
- Added keybinds and hit detection logic (still needs keybind changing support)
- Balancing hardMode to decrease hp from -5 to -3
- Mobile control support in the works
- Added choice logic for the visual novel side of the engine
- Added note movement and note removal logic
- Added note splash and countdown logic
- removeItem now accepts "all" string, removes all items, also now caps to 0 instead of allowing negative items
# 2026-11-16 [v0.0.0-build.4]
Finally keeping 100% track of all features being added
- instant dialogue speed now calls finishTyping() before it calls type(), preventing an issue where it would've typed a character, than finish
- blip pathing now pulls from the correct folder
- blips now use kaplay's audio play system
- sfx now plays when advancing dialogue
- beginning to work on the rewrite for the FNF engine
    - hit handling (haven't transported the keydown logic to target lane & closest notes, just hp, timing score, etc)
    - timing depending on difficulty
    - song json loading
    - different folder pathing
    - ability to bpm change
    - bg rendering
    - sprite rendering <br>
    
Developer's Note (aloev): I remember seeing a twitter post a while ago, something about the topic of FNF being too easy / not much mods ever doing anything with the HP or timing itself; most just adding difficulty via mechanics so I got the idea of a hard mode. As you know, for 90% to 99% of mods, you can beat any song with some level of skill; hell, I was able to beat Blazin' as a complete, utter dogshit noob when I first played the game in early 2026 after 10+ attempts, and now I can FC it easily—point is, I'd like to bring some real challenge in (well it's a setting so it's kinda optional) where you genuinely just have to be good and makes you feel like you're playing a rhythm game for the first time again. <br>

(engine max hp = 200 starting 100) <br>
normal: <br>
sick 45ms +5 hp <br>
good 90ms +2 hp <br>
bad 135ms +0 hp <br>
shit 166ms +0 hp <br>

hard: <br>
sick 30ms +1 hp <br>
good 60ms -5 hp <br>
bad 90 ms -10 hp <br>
shit 166ms -15 hp <br>
# 2026-11-15  [v0.0.0-build.3]
- Added translation feature
# 2026-11-13  [v0.0.0-build.2]
- Added a lot of functions back into the visual novel side of the engine
- Reworked how branches worked from the old
- Added being able to use shaders on sprites
- Changed how images render (now using kaplay's functions)
# 2026-11-11  [v0.0.0-build.1]
- Redid a lot of the folder pathing
- Reworked the old function that sorted out line data "getLine()"
