# Think Slow, Act Fast

**Distilling Slow Frontier Agents for Dynamic Manipulation**

[Open the project page](https://charlie8612.github.io/think-slow-act-fast/)

## Update the page

1. Edit the title, authors, overview, or hardware section in `index.html`. The first three authors currently carry the equal-contribution mark.
2. To update a Figure 3(a) replay, replace its MP4 and poster in `media/`.
3. Open `index.html` directly in your browser to preview the page and test the video controls locally.
4. Commit and push to `main`. GitHub Pages serves the repository root and republishes after each push. Add paper, code, and dataset links to `index.html` when their public URLs are ready.

## Media

The real robot gallery contains three silent iPhone recordings at real speed. Rolling Ball uses IMG_9500, Moving Basket uses IMG_9494, and Bouncing Ball uses IMG_9501.

The method diagram is Figure 1 of the manuscript. The real-robot success table reproduces Table I, with 20 trials per method and task.

The simulation gallery pairs regular and freeze playback for the three Figure 3(a) rollouts. Rolling Ball uses v12 rollout 006, Moving Basket uses v9 rollout 005, and Bouncing Ball uses v9 rollout 001. Each uses attempt 001. The freeze versions add half-second holds at logged agent decisions.

## Method 3 plots

The original XY coordinates in `paths.js` come from the same 50 Hz Figure 3(a) recordings. They end at 1.18 s for Rolling Ball, 2.34 s for Moving Basket, and 0.82 s for Bouncing Ball, just before contact or release. Tool positions use the gripper center or the held basket origin. Moving Basket uses the recorded basket motion capture pose.

Each slider isolates one perturbation. Rolling Ball rotates the path around launch, Moving Basket offsets the radius about the v9 fitted center, and Bouncing Ball uses free-flight MuJoCo replays with different initial X velocities. The tool offset blends in over the first half of each displayed interval. These targets illustrate retargeting before inverse kinematics and outcome checks. They are not additional trials counted in Table I.

## Figure 2 video comparisons

The four Rolling Ball clips in Method 1 show the same fixed-arm Rolling Ball pass from recording `test-20261120_214205`, starting at 153.134 s. Each clip contains 67 frames at 30 fps. A single video keeps the three real views and the three corresponding renders together during playback and seeking. The view names follow Figure 2, where the first camera is overhead despite the raw recording's "side" filename.

The clips use the calibration states s001, v3, v4, and v8. The final comparison uses the calibrated base video. Earlier stages replay the historical fit and rendering settings. The displayed mean SSIM values come from the paper's refinement metrics, not from compressed video frames.

Moving Basket shows the first four seconds of v9 rollout 001 at 24 fps, starting at 95.733 s in the source recording. The four comparison states are 1, 22, 23 and 39. The displayed scores come from the archived three-view refinement measurements using four sample times across the full pass. The simulated task includes a cube in the gripper.

Bouncing Ball uses v9 rollout 001 (source drop 4) at 25 fps, starting at 34.394 s. The four clips share the same free-ball trajectory and estimated source arm pose. Iterations 1 through 12 count cumulative fixed-camera updates reconstructed by replaying the two fits in the order used by `track_recording.py`. With SciPy 1.18.1, the least-squares callback recorded 4 updates for the first view and 8 for the second. Both final parameter vectors matched `cameras.json` exactly. The first clip shows the first accepted update of the overhead camera fit. All three tasks open at iteration 1. The visualization counts color calibration as reconstruction iteration 13. It applies the sensor response and per-camera RGB gains with the camera parameters fixed at iteration 12.

View names match the Figure 2 convention. The source named `side` is shown as Overhead and the source named `overhead` as Side. The Bouncing Ball counts cover camera fitting only and have no associated SSIM scores.

## Demonstration token usage

Method 2 uses the original adaptive Rolling Ball v12 collection (32 attempts) and the v9 metered reruns of Moving Basket (22 attempts) and Bouncing Ball (23 attempts). The sums match the per-attempt records in `handoff/data_collection_token_usage.csv` and `handoff/teleop_metering/attempt_tokens.csv`. Each total includes the first attempts, cached inputs, and outputs. The 5.83 million tokens in Figure 4 refer to a separate adaptive repeat.

## Reconstruction token usage

The Method 1 table sums input and output tokens once per response across 213 distinct usage records. Rolling Ball v12 reuses the v8 scene build (8,113,333 tokens) and black-circle update (2,039,786). The Moving Basket and Bouncing Ball v9 totals each cover one combined session including validation and collection supervision. These are not per-iteration measurements. The demonstration counts in Method 2 come from separate teacher records.
