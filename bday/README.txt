A Year of You – 2026
A little birthday book for two

Open the website
Unzip the download first. Open the website folder and double-click index.html. Everything is included, even the music and fonts. No installation, login or server is needed to preview it on your computer.

Birthday PIN
Tap Unlock on the greeting to open the birthday puzzle. Enter the six digits using the keypad or keyboard. The code is checked automatically. The correct date opens the cover, and Open Our Memories starts the music and first page. Starting over or reloading brings the lock back.
To customize the puzzle, open website/design.js. Change birthdayPin, birthdayClue and pinFormat near the top. Keep the six digits in quotes. MMDDYY means two digits each for month, day and year. This is a playful surprise only. The PIN, photos and letter are included in the files and visible to anyone with the files or access to the site.

Change the opening design
Open website/design.js in VS Code. Save it, then refresh website/index.html to see each change. Keep the commas and quotes in place.

• heading controls the lettering and the girl together. Try changing size from 140 to 145 for a larger greeting, or y from -5.3 to -4 to lower it. On small screens the group stays within a width limit and has less room to move up.
• For just one object, find lettering, girl, kitten, ribbon, stamp, flowers or envelope. Set size to 110 for a 10% increase. Negative x moves left and negative y moves up. Use angle for rotation in degrees. Use show: false to hide it.
• To change the photo, put your PNG or WebP in website/art. In the girl line, for example, change image: "" to image: "art/girl.png". Set it back to "" to restore the original. For a typed greeting, set text on the lettering line. Clear the text to show the lettering image again.
• Change giftButton for the button label or colors for the palette. Remove the leading // on an example inside stickers to add a decoration. The phone section can override settings for screens up to 700 pixels wide.
• If you use the separate Birthday_Preview.html file, find window.birthdayDesign near the top. That file is an independent copy. Changes to design.js affect the extracted website folder only.

Customize the bow, flowers and stamps
Open website/design.js and find the section you want. Put new cutouts in website/art. A transparent PNG or WebP works well. Keep the original files so you can undo a change.

• The decorations behind the book use ribbon, flowers, stamp and envelope. Set showPostmark to false for a clean stamp without wavy lines.
• The pink book uses coverBow, coverFlowers and coverStamp. Set show to false on just the piece you want to remove. To replace one, leave show set to true and change image from "" to "art/my-bow.png" or your own path.
• Inside the book, change pageStickers to hide or replace each kind of sticker wherever it appears on the pages. For example, change image in the stamp row to "art/my-heart.png". This leaves the background and cover unchanged.
• For one month, edit monthlyStickers. The photo setting controls the sticker on the Polaroid, while note controls the ornament above the text on wider screens. Both accept a sticker name, a path or false. For instance, January: { photo: false, note: "art/my-heart.png" }, removes the January photo sticker and adds your heart to the text side. The actual memory photo stays in place.
• To change an image in every location at once, replace the matching file in website/art using the same name and WebP format. The shared files are bow.webp, flowers.webp, stamp.webp and mail.webp.

Put your photos in the book
Inside website/photos, replace 01.jpg for January, 02.jpg for February, and so on through 12.jpg for December. A square crop works best. If you prefer a different filename or format, update the matching photo path in website/memories.js. Use a web image format such as JPG, PNG or WebP. Remove unused photos before publishing.

Tell your story
Open website/memories.js in VS Code. All dates, photo descriptions, captions and letter paragraphs are samples. Change the text inside the quotation marks. Use curly quotes like “this” inside your messages so the code still works. Save and refresh the browser after editing.

The note goes on the Polaroid. Keep it short, around 18 characters. The caption is the paragraph on the page. About 25 to 35 words fits well. The alt field describes the photograph for people using a screen reader. To move a face higher in a cropped photo, add position: "center 25%", after the photo field. Keep the comma after every field except the last.

The letter is at the bottom of the same file. Add as many paragraphs as you like, each in quotation marks, separated by commas. The final line is already in place.

Music
The greeting and closed cover stay silent. Open Our Memories starts the music. Tap anywhere on the record player to pause or resume. The record spins while the music plays. The song loops through the pages and letter. Returning to the cover pauses it, and starting over resets the track. If your device blocks playback, tap the player in the open book.

To change the music without editing code, replace website/music-box.mp3 with your own MP3 using that exact name. Then open website/index.html.
Change musicTitle in website/design.js to the song title you want displayed. For the small album photo, replace website/album-cover.jpg with your own square JPG. You can also set albumCover in design.js to another file such as "our-picture.png".
To keep the original tune as a backup, place your own MP3 beside index.html and change musicFile in website/design.js to its filename, e.g. musicFile: "our-song.mp3". Save and refresh. A missing or unsupported file falls back to the original track.
For the independent Birthday_Preview.html, put the song beside the HTML file and edit musicFile, musicTitle and albumCover near the top of the HTML. Place your custom cover beside the HTML as well. Keep both files together when sharing. Only share music you have permission to use.

Check and share
Test Next and Previous, arrow keys or a horizontal swipe. Open the letter after December. Start again returns to the kitten.
For Netlify, sign in and visit https://app.netlify.com/drop. Drag just the website folder containing index.html into the drop zone. You can update the site by deploying the edited website folder to the same project.
Check the visibility before sending the link. A public site exposes the pictures, music, text and files to others with access to the URL. The envelope is a visual surprise and does not restrict access. Use only material you are comfortable sharing with the selected audience. Test the live link on a phone before the birthday.
