# Retrovise

Turn a photo into an explorable 3D world. Preview a camera move, save your world privately and make a QR photo that reopens it. Already have a Retrovise owner export? Convert the ZIP into a Blender scene locally.

**What's new in 0.4.1** — The original manual export guide is still available. This update adds a local Node.js MCP server with five tools. It can open a private review on your computer, connect to Retrovise with your permission and write files in your Retrovise folder. Installing the plugin starts no upload, generation or purchase.

## Get started

Use Claude Code on your computer with Node.js 22 or newer on PATH. The web version of Claude cannot run this local server. Check the version in the directory first. Version 0.1.1 contains only the manual guide. When version 0.4.1 or later is listed, install it and start a new session.

```text
/plugin install retrovise-export-guide@anthropic-plugin-directory
```

## Try these prompts

- “Use Retrovise to make a 3D world from a photo I’ll choose.”
- “Check the progress of my Retrovise world.”
- “Open my saved Retrovise worlds so I can make a QR photo.”
- “Convert my Retrovise owner ZIP to a Blender scene.”

## Make and share a world

1. Open the private localhost link on the same computer. Keep Claude Code running. Choose a JPEG or PNG up to 40 MiB in the review window. Keep the original file out of chat.
2. Connect with Google. You must be 18 or older and legally an adult. Check the available credits and permissions, including permission for training. Your photo stays local until you confirm **Upload photo**.
3. **Approve analysis** reserves one world credit and sends the image to World Labs. Choose a focal point, review the generation and select **Build world**. AI reconstructs the scene and estimates what was outside the frame. These details may be inaccurate.
4. Keep the review visible to check progress. **Preview camera motion** renders a local GIF. **Save world** stores the world privately and spends the reserved credit.
5. Optionally choose **Create QR photo**. Anyone with the link who signs in can view the world and pass on the link. **Revoke this link** stops future access through that link. It cannot take back files people saved. For a new QR photo of a saved world, choose the original image again. If it cannot be matched locally, share a viewing link instead.

## Credits

Sign in with Google on desktop to use your existing credits or a single eligible trial world. The trial includes no memory additions. You can create a world without Android or Blender.

New packs are sold only in Retrovise for Android. Each one-time purchase includes **five worlds with two memory additions per paid world**. Memory editing takes place in the Android app. With no credits left, the review can show a QR code for [Google Play](https://play.google.com/store/apps/details?id=app.threshold.photos). Sign in to Retrovise on Android with the same Google account, open **Account**, select the pack and check the local price in Google Play. If payment is pending, wait and reopen Account to sync it. Once credits appear, choose **Refresh credit balance** on desktop. Claude cannot make purchases for you.

## Blender and troubleshooting

- Use an eligible Retrovise ZIP you own. The plugin runs the included importer in Blender 5.3 or later and writes a new .blend file. You get Gaussian splats and included memory layers. Conversion is free and works offline. A shared QR photo grants viewing access only. Direct cloud export is currently unavailable.
- Point `RETROVISE_BLENDER` to the absolute Blender executable path if it is installed in a different folder. Files are saved in the Retrovise folder in your home directory unless you set `RETROVISE_WORKSPACE` before starting Claude Code.
- Only one review can use port 43827. End an earlier session first. If Google sign-in stalls, allow the popup and select **Restart sign-in**.
- Closing a tab can leave a credit reserved for up to 24 hours. Check **My saved worlds → Find unfinished desktop builds** before starting again. A confirmed failure or cancellation releases the reservation.

## Privacy and support

The [desktop privacy notice](PRIVACY.md) explains local files, Claude previews, external processing, sharing and deletion. Read the [Retrovise privacy policy](https://photos.system2arena.fyi/privacy) and [terms](https://photos.system2arena.fyi/terms) before connecting. For help, contact [Retrovise support](https://photos.system2arena.fyi/support). Keep private review links, photos, payment details and credentials out of support requests.

[Plugin license](LICENSE) · [Third-party notices](third-party.txt)
