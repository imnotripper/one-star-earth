# One-Star Earth: An Alien's Verdict — candidate selection

Brief: a one-star review of planet Earth as filed by a disappointed alien
tourist, no more than two sentences. Judge weighs, most important first:
(1) one-star review of Earth from a disappointed alien tourist's point of
view; (2) the complaint comes from a visitor's fresh eyes, treating human
life as odd hotel amenities, customs or transport; (3) one specific, vivid
grievance a traveller would actually log, not a vague insult; (4) funny
through understatement or deadpan delivery, not shouting or stacked
insults; (5) stays within two sentences and closes on a verdict a real
review site would publish. Blind rounds — no public field to study;
internal duel only.
Gate: 1–250 chars, at most two sentences.

## Candidates
1. "The locals queue for hours to stare at a rock, then complain the wifi is slow. One star; the gift shop sells the same rock for forty dollars."
2. "Gravity works, but the checkout queues do not: I waited forty minutes to buy water that fell from the sky for free. Would not return; the locals call this normal."
3. "Room service took two hours, the bed was a rectangle, and the hosts kept asking me to smile for a small black box. One star — would not recommend this planet to other travellers."
4. "The transport runs on time only when nobody needs it, and the locals pay to sit in traffic they built themselves. One star; the views are free, which explains the price of everything else."
5. "I asked for directions and was sent to a queue; I asked in the queue and was sent back. One star — the planet is lovely, the system is not."
6. "The air is free but the water comes in a bottle, the beds face a glowing rectangle, and everyone apologises to machines. One star; the sunsets are excellent, the service is not."
7. "Check-in required a password, a fingerprint, and a small dance I was not warned about. One star — the beaches are nice, but I will not be back."
8. "The hotel boasted a pool, a spa and a view; the pool was a puddle, the spa was a chair, and the view was a car park. One star; the brochure lied in three languages."

Alternates considered and cut before duelling: "The locals worship a glowing rectangle, argue with it, then blame it for the weather." (fresh eyes, but no grievance a traveller would log — criterion 3 fails); "I came for the oceans and stayed for the queues; both are endless, only one is free." (a quip, not a review — no verdict close).

## Duel (pairwise, rubric order: alien POV > fresh-eyes amenities > specific grievance > deadpan > two sentences + verdict close)
- #1 vs #2: #1 wins — #2's water grievance is strong and its "Gravity works" opening is a nice alien touch, but #1's rock-then-gift-shop is one tighter grievance with a funnier, more publishable verdict.
- #1 vs #3: #1 wins — #3 lists three complaints, so no single grievance lands (criterion 3); #1 keeps one grievance and lets the second sentence be the verdict.
- #1 vs #8: #1 wins — #8 is a good hotel joke, but it is a list of three letdowns; #1's two sentences each do exactly one job.
- #2 vs #4: #2 wins — #4's traffic observation is generic grumbling (criterion 2 warns against it); #2 logs a timed, specific wait.
- #5 vs #7: #5 wins — #7's "small dance" is a nice image but the grievance is invented procedure; #5's directions-to-queue loop is a grievance every traveller has actually filed.
- #6 vs #3: #6 wins — #6 at least holds one voice throughout; #3 reads as three separate complaints stapled together.

Winner: #1 (141 chars, 2 sentences). LLM second opinion not applicable:
llm-duel.mjs is a calibration tool requiring an official_winner, and this
competition is open with blind rounds.

Verified by running main.ts: `wrote /output/entry.txt (141 chars)` — the
file on disk reads back byte-identical to the text above.
