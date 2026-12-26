# New-game

**Food fight** is a round-based PvP first-person shooter for the browser. Pick a snack, squirt ketchup at your friends, and grab wacky powerups. The last snack standing wins the round; the first to three round wins takes the match.

## Play online

1. Open the page and choose **Create a room**.
2. Send friends the invite link or the five-letter code. A room holds up to 8 players.
3. Everyone chooses **Join the fight**. The match starts once two players are in.

No accounts are needed. Players' browsers connect directly to each other over WebRTC, so people in a room can see each other's IP address. The free public [PeerJS](https://peerjs.com) server introduces them. Some strict networks and VPNs block direct connections.

## Host it on GitHub Pages

In the repository, go to **Settings > Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`. The whole game is `index.html`; there is no build step.

To use your own PeerJS server, set `window.FOODFIGHT_PEER` to its [connection options](https://peerjs.com/docs/#peer-options) before the game script runs.
