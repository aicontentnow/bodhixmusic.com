/* THE SONGS. The front page reads this file. A new song is a new block here, plus its files in songs/<name>/.

   title  the word, as on the badge
   out    release day. The page changes by itself at midnight in Vancouver:
            until the Monday of that week   JANUARY 8
            Monday to Thursday              THIS FRIDAY
            from release day on             OUT NOW
   link   >>> THE PUBLIC SONG LINK GOES HERE, between the quotes <<<
          Empty: the page uses the three side links below. Filled: one big button for the song shows as well.
   line   the sentence that opens Hear it
   folder holds side-a.webp side-b.webp side-c.webp (640 x 640) and side-a.mp3 side-b.mp3 side-c.mp3 (30 seconds each)
   sides  words, cover description and link of each side
   film   the silent clip: before.mp4 friday.mp4 out.mp4 poster.webp in the same folder. No film yet: film: null

   Songs stand in release order. A new song takes over the front page on the Monday of its release week,
   and the song before it moves down to the Out now row. Nothing to take away by hand. */
window.BX_SONGS = [
  {
    title: "Enigmatic",
    out: "2027-01-08",
    link: "",
    line: "Unmasking is the album. Enigmatic is the first song: Side A, B and C.",
    folder: "songs/enigmatic/",
    sides: {
      a: { line: "The riff. Loud, nobody singing.",
           cover: "Cover of Enigmatic, Side A: white shirt, black tie, blue name tag that reads Enigmatic",
           link: "https://distrokid.com/hyperfollow/bodhix/enigmatic-side-a" },
      b: { line: "There are no words yet, so I yodel.",
           cover: "Cover of Enigmatic, Side B: black shirt, loose hot pink tie, white name tag that reads Enigmatic",
           link: "https://distrokid.com/hyperfollow/bodhix/enigmatic-side-b" },
      c: { line: "I finally find the words.",
           cover: "Cover of Enigmatic, Side C: open blue shirt, turquoise and brown beads, black name tag that reads Enigmatic",
           link: "https://distrokid.com/hyperfollow/bodhix/enigmatic-side-c-2" }
    },
    film: null
  }
];
