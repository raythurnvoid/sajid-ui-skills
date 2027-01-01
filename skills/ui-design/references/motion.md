# Motion

## What needs to move?

- **Show travel.** A loop jumps back → give its first and last frames the same position. One example moves 2rem right by halfway through a 2s cycle, then returns. For a steady spin, turn from 0° to 360° at constant speed so the ends meet. [0:58](https://youtu.be/hZh-CiPt91w?t=58) [1:07](https://youtu.be/hZh-CiPt91w?t=67) [1:34](https://youtu.be/hZh-CiPt91w?t=94)
- **Show a change of state.** Uniform scaling keeps the proportions of a rectangle. To change its shape, try matching its width to its height and rounding the corners into a circle. To reveal an object in place, expand a circular mask from its center. In one bar the radius goes from 0% to 75% and back. [1:46](https://youtu.be/hZh-CiPt91w?t=106) [2:04](https://youtu.be/hZh-CiPt91w?t=124) [2:08](https://youtu.be/hZh-CiPt91w?t=128)
- **Combine changes around one instant.** For something receding, move it away and shrink it together. In one example, 2rem of rightward motion and half size coincide at the midpoint. For something approaching, increase size and opacity together. Try scale 1 to 1.5 and opacity 0.5 to 1. To soften an exit, increase blur from 0 to 5px as opacity falls to 0.5. [1:56](https://youtu.be/hZh-CiPt91w?t=116) [2:10](https://youtu.be/hZh-CiPt91w?t=130) [2:13](https://youtu.be/hZh-CiPt91w?t=133)

## How should it settle?

Compare the same distance and duration. Use ease-in for a slow start that accelerates, ease-out for a quick start and gentle stop, or ease-in-out between rests. Flattening the start of the curve delays motion. Making it steep gives an early burst. For a playful turn, try cubic-bezier(0.3, 0.8, 0.2, 1.3) to pass the target and settle back. Skip the overshoot for a precise position. [2:19](https://youtu.be/hZh-CiPt91w?t=139) [2:33](https://youtu.be/hZh-CiPt91w?t=153) [2:39](https://youtu.be/hZh-CiPt91w?t=159) [3:03](https://youtu.be/hZh-CiPt91w?t=183) [3:21](https://youtu.be/hZh-CiPt91w?t=201)

## Show what can be used

- Hover on a row of links → grow an underline from the left. In a vertical list with room to the side, shift the label slightly right while a short dash grows left. Keep the current destination distinct after hover ends. [5:48](https://youtu.be/hZh-CiPt91w?t=348) [6:08](https://youtu.be/hZh-CiPt91w?t=368)
- For a button with a glossy surface, clip a faint, slanted highlight to its edges. Sweep a bright center with transparent ends from one button width left to one width right on hover. Leave the label still. [7:41](https://youtu.be/hZh-CiPt91w?t=461) [7:46](https://youtu.be/hZh-CiPt91w?t=466) [7:51](https://youtu.be/hZh-CiPt91w?t=471)

## Two-sided cards

- **At rest.** Keep a visible cue on both faces. On Sajid’s poster, one bottom strip pairs the title on the left with a quiet Flip button on the right. The back repeats the cue in the same corner. [8:01](https://youtu.be/hZh-CiPt91w?t=481) [9:13](https://youtu.be/hZh-CiPt91w?t=553)
- **In motion.** Clicking the card turns both faces 180° around the vertical axis. Another click turns it back. [9:22](https://youtu.be/hZh-CiPt91w?t=562) [9:27](https://youtu.be/hZh-CiPt91w?t=567) The strip moves with the poster. Rounded genre tags turn with the details. Sajid’s CSS sets a 1s transition. [8:03](https://youtu.be/hZh-CiPt91w?t=483) The custom curve above lets the card swing slightly past its resting angle and settle flat. [9:43](https://youtu.be/hZh-CiPt91w?t=583)
- **Depth.** Put perspective on the parent. In this example, 800px softens the distortion seen at 100px. [8:30](https://youtu.be/hZh-CiPt91w?t=510) [8:39](https://youtu.be/hZh-CiPt91w?t=519) Use `preserve-3d` on the turning part. Start the back face at 180° and hide each face when it points away. [8:41](https://youtu.be/hZh-CiPt91w?t=521) [9:19](https://youtu.be/hZh-CiPt91w?t=559)

**Working method.** Check both directions. The near edge grows during the turn. Leave room for the corners to clear nearby text and the screen edges. Check that neither label is mirrored.

## Lead into the next view

- **An opening demonstration.** When its section enters view, a tilted panel can come upright. Try 800px perspective, 90° X rotation, 50px down, half size and half opacity. End flat at full size and opacity in the normal position. For a short display line, individual letters can sharpen in sequence instead. Keep long reading text still. [10:21](https://youtu.be/hZh-CiPt91w?t=621) [10:28](https://youtu.be/hZh-CiPt91w?t=628) [10:34](https://youtu.be/hZh-CiPt91w?t=634) [10:39](https://youtu.be/hZh-CiPt91w?t=639) [10:43](https://youtu.be/hZh-CiPt91w?t=643) [10:50](https://youtu.be/hZh-CiPt91w?t=650) [10:55](https://youtu.be/hZh-CiPt91w?t=655)
- **A button becomes a card.** Two labels stretching together → hide the button label, widen the top and curve the lower sides inward halfway, then finish the rectangular card and show its text. On close hide the card text first, reverse the shape and restore the button label. Use a simple panel swap if the shape change adds nothing. [17:26](https://youtu.be/hZh-CiPt91w?t=1046) [18:10](https://youtu.be/hZh-CiPt91w?t=1090) [18:13](https://youtu.be/hZh-CiPt91w?t=1093) [18:33](https://youtu.be/hZh-CiPt91w?t=1113) [18:38](https://youtu.be/hZh-CiPt91w?t=1118)

## Trace, draw or light an edge?

1. A dot sitting on a path → animate its distance from 0% to 100%. Follow the box edge for a simple perimeter. For a symbol, follow its SVG path inside the same scalable drawing. [13:06](https://youtu.be/hZh-CiPt91w?t=786) [13:24](https://youtu.be/hZh-CiPt91w?t=804) [13:38](https://youtu.be/hZh-CiPt91w?t=818) [14:12](https://youtu.be/hZh-CiPt91w?t=852)
2. For a line that draws itself, treat the path length as 1. Set dash and gap to 1 each. Reduce the stroke dash offset from 1 to 0, then reverse to erase. To move only color, leave the outline fixed and rotate a two-color stroke gradient around the center with no fill. [14:59](https://youtu.be/hZh-CiPt91w?t=899) [15:05](https://youtu.be/hZh-CiPt91w?t=905) [15:15](https://youtu.be/hZh-CiPt91w?t=915) [15:27](https://youtu.be/hZh-CiPt91w?t=927) [15:41](https://youtu.be/hZh-CiPt91w?t=941) [15:55](https://youtu.be/hZh-CiPt91w?t=955)
3. For a staged scan effect on hover, center the fingerprint over two half-width panels. A flash and instant cut → sweep the shine, start drawing the fingerprint at 0.3s, start pulsing the shadow blur and spread at 0.6s, then shrink each panel toward its outer edge at 1s. The effects overlap. For routine feedback a simple state change may be enough. [16:16](https://youtu.be/hZh-CiPt91w?t=976) [16:18](https://youtu.be/hZh-CiPt91w?t=978) [16:30](https://youtu.be/hZh-CiPt91w?t=990) [16:33](https://youtu.be/hZh-CiPt91w?t=993) [16:41](https://youtu.be/hZh-CiPt91w?t=1001) [16:50](https://youtu.be/hZh-CiPt91w?t=1010) [16:57](https://youtu.be/hZh-CiPt91w?t=1017)

Check the trigger, midpoint, finish and immediate reversal. Keep the result clear with movement disabled. For reactions, counts, validation and retry, see [Feedback](feedback.md).
