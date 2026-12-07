# Think Slow, Act Fast

**Distilling Slow Frontier Agents for Dynamic Manipulation**

[Open the project page](https://brian4685380.github.io/think-slow-act-fast/)

## Update the page

1. Edit the title, authors, overview, or hardware section in `index.html`. The first three authors currently carry the equal-contribution mark.
2. To change a demonstration, replace its MP4 and poster in `media/`. Update the caption and event time in `site.js`. For the initially selected rolling-ball clip, also update the HTML fallback. The camera selector expects a 4:1 strip with side, overhead, and wrist views from left to right.
3. Open `index.html` directly in your browser to preview the page and test the video controls locally.
4. Commit and push to `main`. GitHub Pages serves the repository root and republishes after each push. Add paper, code, and dataset links to `index.html` when their public URLs are ready.

## Media

The real robot gallery contains five silent, real-speed H.264 encodes of the iPhone recordings. Rolling Ball uses IMG_9500 and IMG_9498, Moving Basket uses IMG_9494 and IMG_9492, and Bouncing Ball uses IMG_9501. The short and long controls switch recordings within a task.

The method diagram is Figure 1 of the manuscript. The real-robot success table reproduces Table I, with 20 trials per method and task.

The five-second simulation teaser shows the rolling ball, basket catch, and cube toss side by side at half speed. On phones, the task buttons select one panel.

The gallery plays successful **agent demonstrations in simulation**. The rolling-ball clip comes from v10, rollout 003, attempt 001. The basket catch comes from v5, rollout 001, attempt 001. The cube toss comes from v9, rollout 001, attempt 001. Event times in the player use the corresponding simulation logs.

The hardware comparison shows **trajectory replay**. The physical Piper executes the saved rolling-ball v8 scene 01, attempt 01 trajectory at half speed, alongside the corresponding simulated motion.
