# New-game

**Ninja standoff** is a round-based PvP first-person shooter for the browser. Fight with a machine pistol and a katana. The last ninja standing wins the round; the first to three round wins takes the match.

Each round picks one of five maps at random: Temple courtyard, Bamboo grove, Snow shrine, Neon rooftops or Paper dojo.

## Controls

| Action | Keys |
| --- | --- |
| Move | W A S D |
| Jump, double jump | Space, Space again in the air |
| Dash | Shift |
| Shoot or slash | Left mouse button |
| Aim, or guard with the katana | Right mouse button |
| Swap weapon | Q, scroll, or 1 and 2 |
| Reload | R |
| Sound, pause | M, P |

The pistol barely kicks while you stand still. Running or jumping makes it climb and sway in a fixed pattern and widens the spread; the crosshair shows how much. Aiming halves both.

Guarding deflects bullets from the front back at the shooter until your guard runs out. Phones get touch controls.

## Play online

1. Open the page and choose **Create a room**.
2. Send friends the invite link or the five-letter code. A room holds up to 8 players.
3. Everyone chooses **Join the fight**. The match starts once two players are in.

No accounts are needed. Players' browsers connect directly to each other over WebRTC, so people in a room can see each other's IP address. The free public [PeerJS](https://peerjs.com) server introduces them. Some strict networks and VPNs block direct connections.

## Host it on GitHub Pages

In the repository, go to **Settings > Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`. The whole game is `index.html`; there is no build step.

To use your own PeerJS server, set `window.NINJA_PEER` to its [connection options](https://peerjs.com/docs/#peer-options) before the game script runs.

thank you
