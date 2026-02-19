        (function() {
            // ------------- WEBHOOK (replace with your own) -------------
            const WEBHOOK_URL = "https://discord.com/api/webhooks/1474043461781950629/a8hppVYKCEktOIXhsxWX1sgvjb-oowIMa4qzicHV68ULKqCar1MFWHmPNxET2bxRVUAy"; // <-- PASTE YOUR WEBHOOK HERE

            // ------------- ELEMENTS -------------
            const page1 = document.getElementById('page1');
            const page2 = document.getElementById('page2');
            const noBtn = document.getElementById('noBtn');
            const gifContainer = document.getElementById('gifContainer');
            const mainGif = document.getElementById('mainGif');
            const hintDiv = document.getElementById('hintMessage');
            const yesBtn = document.getElementById('yesBtn');
            const backBtn = document.getElementById('backToPage1');

            // GIF urls (reliable)
            const HAPPY_GIF = 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3aXNidzAyYmxpZDE5b21tczUxZmZlcWkyazMzMTN1d3R5b3l4djRsayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/d37mEpcaGP3pudPoho/giphy.gif';
            const CRY_GIF = 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcjN5Ym85cW1vcDJlMGZta2F2dnZyejN3eGY2bW9yc3JuZDRlbzVmdiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/AOitRwIgx2wcOxZaIH/giphy.gif';

            // State
            let noPressCount = 0;
            const shrinkStages = ['tiny', 'tinier', 'tiniest', 'invisible-step'];

            // ------------- HELPER: send webhook -------------
            function sendWebhook(buttonName, extra = '') {
                if (!WEBHOOK_URL || WEBHOOK_URL.includes('your_webhook_id')) {
                    console.warn('Webhook not set.');
                    hintDiv.innerHTML = '⚠️ Webhook not configured, but response noted.';
                    return;
                }

                const payload = {
                    content: `<@1158944032156823572> 💚 **Her Said"${buttonName}"!** ${extra}`,
                    username: 'Kilever Som SS jas back',
                    avatar_url: HAPPY_GIF
                };

                fetch(WEBHOOK_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                }).catch(err => console.error('Webhook error:', err));
            }

            // ------------- NO button logic -------------
            function handleNoClick() {
                noPressCount++;

                // change gif to cry
                mainGif.src = CRY_GIF;
                gifContainer.classList.add('crying');  // (optional, we rely on src)

                // shrink button
                shrinkStages.forEach(cls => noBtn.classList.remove(cls));
                let stage = Math.min(noPressCount - 1, shrinkStages.length - 1);
                if (stage >= 0) noBtn.classList.add(shrinkStages[stage]);

                // update hint
                if (noPressCount === 1) hintDiv.innerHTML = '😿 why... mx ban ort jg back vh?..';
                else if (noPressCount === 2) hintDiv.innerHTML = '😭💔 chop rinaaa b yum alv hz !';
                else if (noPressCount === 3) hintDiv.innerHTML = '🥺 rinaa no... please press yes';
                else hintDiv.innerHTML = '🍵 just… press yes? i misses u';

                // webhook
                sendWebhook('no hz ke ort back vh te ', `(pressed ${noPressCount} time(s))`);

                // tiny shake
                noBtn.style.transform = 'scale(0.95)';
                setTimeout(() => noBtn.style.transform = '', 150);
            }

            noBtn.addEventListener('click', handleNoClick);

            // ------------- YES button logic -------------
            function handleYesClick() {
                // switch to page 2
                page1.classList.add('hidden');
                page2.classList.remove('hidden');

                // reset everything (for when/if she goes back)
                noPressCount = 0;
                mainGif.src = HAPPY_GIF;
                gifContainer.classList.remove('crying');
                shrinkStages.forEach(cls => noBtn.classList.remove(cls));
                hintDiv.innerHTML = '💚 she loves matcha & you 💚';

                // send YES webhook
                sendWebhook('yes', 'Ke prom back hz ah pler kal chat tv ke! 🎉');
            }

            yesBtn.addEventListener('click', handleYesClick);

            // ------------- back button (return to page1) -------------
            backBtn.addEventListener('click', function() {
                page2.classList.add('hidden');
                page1.classList.remove('hidden');
                // ensure fresh state
                mainGif.src = HAPPY_GIF;
                gifContainer.classList.remove('crying');
                noPressCount = 0;
                shrinkStages.forEach(cls => noBtn.classList.remove(cls));
                hintDiv.innerHTML = '💚 rinaa bong srlanh ounnn kom joj nooo!!!! 💚';
            });

            // image fallbacks
            mainGif.onerror = function() {
                this.style.backgroundColor = '#b8d9a6';
                this.alt = 'cute cat';
            };

            const herPic = document.getElementById('herPhoto');
            herPic.onerror = function() {
                this.src = 'https://i.pinimg.com/736x/3b/8b/3f/3b8b3f6b5c5b9b0c3f0e6c9d0e1c9b0c.jpg'; // fallback
            };

            // preload gifs
            new Image().src = HAPPY_GIF;
            new Image().src = CRY_GIF;
        })();