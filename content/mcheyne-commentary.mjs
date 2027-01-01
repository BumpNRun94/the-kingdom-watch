// Short commentary notes for Robert Murray M’Cheyne’s daily Bible reading plan.
// Each day has two notes: the first Family reading (readings[0]) and the first Private reading (readings[2]).
// Excerpted and lightly abridged from John Gill, An Exposition of the Old and New Testaments (public domain).
// Indexed by month (0 = January), day (0 = day 1), then note (0 = Family, 1 = Private).

const mcheyneCommentary = [
  // January
  [
    [
      { reference: "Genesis 1:1", text: "By the heaven some understand the supreme heaven, the heaven of heavens, the habitation of God, and of the holy angels; and this being made perfect at once, no mention is after made of it, as of the earth." },
      { reference: "Ezra 1:1", text: "Not in the first of his reign over Persia, for he had been many years king over that, and now had all the kingdoms of the earth given him, Ezra 1:2, but over Babylon, and the dominions belonging to it, which commenced with Darius upon the taking of Babylon; he reigned in all thirty years, as Cicero from a Persian writer relates." },
    ],
    [
      { reference: "Genesis 2:1", text: "Perfected and completed in the space of six days, gradually, successively, in the manner before related; by the word and power of God they were on the first day created out of nothing, but they were not perfected, beautified, and adorned, and filled, until all the creatures in the world were made." },
      { reference: "Ezra 2:1", text: "This chapter contains a list of those that went up from Babylon to Jerusalem, of their leaders, their chief men, princes and priests, Ezra 2:1 of the people, described by their families, towns, and cities, and number of persons, Ezra 2:3, of the priests, Levites, and Nethinims, Ezra 2:36, and of those that could not make out their genealogy, people and priests." },
    ],
    [
      { reference: "Genesis 3:1", text: "Many instances are given of the subtlety of serpents, in hiding their heads when struck at, rolling themselves up, stopping their ear at the voice of the charmer, putting off their skin, lying in sand of the same colour with them, and biting the feet of horses, and other things of the like kind." },
      { reference: "Ezra 3:1", text: "The month Tisri, which answers to part of September and October; or when it \"was approaching\", for before it was actually come some following things were done, the people met, and an altar was built; for on the first day of it sacrifices were offered, Ezra 3:6, and the children of Israel were in the cities." },
    ],
    [
      { reference: "Genesis 4:1", text: "An euphemism, or modest expression of the act of coition. Jarchi interprets it, \"had known\", even before he sinned, and was drove out of the garden; and so other Jewish writers, who think he otherwise would not have observed the command, \"be fruitful and multiply\"." },
      { reference: "Ezra 4:1", text: "The Samaritans, as appears from Ezra 4:2, heard that the children of the captivity; the Jews, who had been in captivity seventy years, and were just come out of it, and still were not quite free, but under the jurisdiction and control of the king of Persia: builded the temple unto the Lord God of Israel." },
    ],
    [
      { reference: "Genesis 5:1", text: "An account of persons born of him, or who descended from him by generation in the line of Seth, down to Noah, consisting of ten generations." },
      { reference: "Ezra 5:1", text: "The grandson of Iddo; for he was the son of Berechiah, Zechariah 1:1, prophesied unto the Jews that were in Judah and Jerusalem, in the name of the God of Israel; this they both did in the second year of Darius." },
    ],
    [
      { reference: "Genesis 6:1", text: "Either mankind in general, or rather the posterity of Cain, who were mere natural men, such as they were when born into the world, and as brought up in it, destitute of the grace of God, and of the knowledge and fear of him." },
      { reference: "Ezra 6:1", text: "To make inquiry after the edict of Cyrus, to search the public records for it: and search was made in the house of the rolls; or \"books\", in a public library or museum: where the treasures were laid up in Babylon; where things of worth and value were reposited." },
    ],
    [
      { reference: "Genesis 7:1", text: "After Noah had built the ark, and got all things ready as were commanded him; and when it was but seven days ere the flood would begin: Come thou and all thy house into the ark; that is, he and his wife, his three sons and their wives; for thee have I seen righteous before me in this generation." },
      { reference: "Ezra 7:1", text: "The finishing of the temple, and the dedication of it, and keeping the passover: in the reign of Artaxerxes king of Persia; in the seventh year of his reign, Ezra 7:7, who is the same with Darius in the preceding chapter; so Jarchi and Aben Ezra; Ezra the son of Seraiah." },
    ],
    [
      { reference: "Genesis 8:1", text: "Not that God had forgotten Noah, for he does not, and cannot forget his creatures, properly speaking; but this is said after the manner of men, and as it might have seemed to Noah, who having heard nothing of him for five months, and having been perhaps longer in the ark than he expected, might begin to think that he was forgotten of God." },
      { reference: "Ezra 8:1", text: "Which follows from hence to the end of Ezra 8:14, that went up with me from Babylon; with Ezra the priest and scribe, the writer of this book: in the reign of Artaxerxes the king; that is, Darius Hystaspis, in the seventh year of his reign, see Ezra 7:1, though many think Artaxerxes Longimanus is meant." },
    ],
    [
      { reference: "Genesis 9:1", text: "With temporal blessings, not spiritual ones; for though some of them were blessed with such, yet not all, particularly Ham: and said unto them, be fruitful and multiply, and replenish the earth; depopulated by the flood." },
      { reference: "Ezra 9:1", text: "When the captives with Ezra had refreshed themselves, and weighed the money and vessels they brought, and put them into the hands of proper persons, and offered sacrifices, and delivered the king's commissions to his lieutenants and governors, and shown his own: the princes came to me." },
    ],
    [
      { reference: "Genesis 11:1", text: "Or had been, before the flood, and from that time to this, and still was, until the confusion took place; the account of which, and the occasion of it, are given in this chapter." },
      { reference: "Ezra 10:1", text: "Had confessed the sins of the people in prayer and supplication, with many tears: and casting himself down before the house of God; in the outward court before the temple, his face turned towards it, where he lay prostrate: there assembled to him out of Israel a very great congregation of men, and women, and children." },
    ],
    [
      { reference: "Genesis 12:1", text: "In Ur of the Chaldees, before he came and dwelt in Charran, as seems from Acts 7:2 and so Aben Ezra interprets it; but Jarchi and others think, that what follows was said to him in Haran, and so the words may be more literally rendered, \"and the Lord said unto Abram\"; after the death of Terah, who died in Haran." },
      { reference: "Nehemiah 1:1", text: "Or his transactions and deeds; for yrbd \"dibre\" signifies things done, as well as words spoken; who Hachaliah his father was is not known; the Arabic version adds, the high priest, without any foundation." },
    ],
    [
      { reference: "Genesis 13:1", text: "That country lying low, and so more easy to be watered by the river Nile, as it was, and Canaan being higher; whither he went, but not till the famine in Canaan ceased: he went out of Egypt, as the Jewish chronologers say, after he had been there three months; but Artapanus an Heathen writer, says, he stayed there twenty years." },
      { reference: "Nehemiah 2:1", text: "It was still but in the twentieth year of his reign; for though Nisan or March was the first month of the year with the Jews, and from whence the reigns of their kings were dated; yet, with other nations, Tisri or September was the beginning of the reigns of their kings." },
    ],
    [
      { reference: "Genesis 14:1", text: "Or Babylon, as Onkelos, where Nimrod began his kingdom, Genesis 10:8. This was Nimrod himself, as the Jewish writers generally says; though more likely Ninyas the son of Ninus and Semiramis, and grandson of Nimrod; or rather some petty prince or deputy governor of Shinar, under the king of Babylon." },
      { reference: "Nehemiah 3:1", text: "This was the grandson of Jeshua or Joshua the high priest, his father's name was Joiakim, Nehemiah 12:10, being high priest, and rising first, he set a good example both to the priests and to the people, and served no doubt greatly to animate and encourage them: and they built the sheep gate." },
    ],
    [
      { reference: "Genesis 15:1", text: "The battle of the kings, the captivity of Lot, the rescue of him and his goods, and of those of Sodom and Gomorrah by Abram, and the conversation that passed between him, and the kings of Sodom and Salem: the word of the Lord came unto Abram in a vision." },
      { reference: "Nehemiah 4:1", text: "Or were building it; for as yet it was not finished, see Nehemiah 4:6, he was wroth, and took great indignation; inwardly, though outwardly he pretended to treat the work with contempt, as if it never would be accomplished, which yet he feared: and mocked the Jews; as a set of foolish builders, and unable to finish what they had begun." },
    ],
    [
      { reference: "Genesis 16:1", text: "She is before said to be barren, and he to be childless, Genesis 11:30; God had promised him a seed, but as yet he had none, which was a trial of his faith." },
      { reference: "Nehemiah 5:1", text: "Those of the poorer sort: against their brethren the Jews; the rich that oppressed them; and this cry or complaint was made to Nehemiah for redress." },
    ],
    [
      { reference: "Genesis 17:1", text: "Which was thirteen years after the birth of Ishmael last mentioned; so many years more it was before be is expressly told he should have a son by Sarai, or had the promise of Isaac, which was for the trial of his faith." },
      { reference: "Nehemiah 6:1", text: "Quite finished it: and that there was no breach left therein; but all was made up firm and strong: though at that time I had not set up the doors upon the gates; not upon all of them, though some might by the particular builders of them." },
    ],
    [
      { reference: "Genesis 18:1", text: "That is, to Abraham; and very likely this appearance of God was quickly after the affair of the circumcision, to show his approbation of his ready obedience to his command; and at this time he was in the plains, or at the oaks of Mamre, the oaken grove there, as has been observed on Genesis 13:18." },
      { reference: "Nehemiah 7:1", text: "Which was not done when Sanballat sent his first letter, but now was, Nehemiah 6:1, and the porters and the singers, and the Levites were appointed." },
    ],
    [
      { reference: "Genesis 19:1", text: "Or \"the two angels\", the two men who were angels in the likeness of men, that had been with Abraham in the heat of the day at Hebron, on the evening of the same day came to Sodom: and Lot sat in the gate of Sodom." },
      { reference: "Nehemiah 8:1", text: "A large and commodious street for such a company of people, which led to the water gate, of which see Nehemiah 3:26 hither the people gathered with great unanimity, zeal, and affection: and they spoke unto Ezra the scribe." },
    ],
    [
      { reference: "Genesis 20:1", text: "He returned from the plains or oaks of Mamre, where he had lived fifteen or twenty years, into the more southern parts of the land of Canaan: the reason of this remove is not certain; some think, because he could not bear the stench of the sulphurous lake, the cities of Sodom and Gomorrah were become." },
      { reference: "Nehemiah 9:1", text: "The seventh month, the month Tisri or September, two days after the feast of tabernacles was ended: the children of Israel were assembled with fasting, and with sackclothes, and earth upon them; which were all outward tokens of mourning and humiliation, see Joel 1:8 which they could not show during the festival." },
    ],
    [
      { reference: "Genesis 21:1", text: "To Abraham, Genesis 17:16; in a way of mercy and kindness, by fulfilling his promise, giving strength to conceive and bear a child; see 1 Samuel 2:21: and the Lord did unto Sarah as he had spoken; which intends the same thing in different words." },
      { reference: "Nehemiah 10:1", text: "In this chapter we have the names of the persons that signed and sealed the covenant mentioned in the last chapter, Nehemiah 10:1, and the things they agreed unto and promised to perform." },
    ],
    [
      { reference: "Genesis 22:1", text: "Recorded in the preceding chapter: according to the Talmudists, the following affair was transacted quickly after the weaning of Isaac, when he was about five years old, which is the opinion of some, as Aben Ezra on Genesis 22:4; makes mention of." },
      { reference: "Nehemiah 11:1", text: "Where it was proper they should, being the metropolis of the nation, both for the performance of their offices, and to protect and defend it, as well as to set an example to the people, and encourage them to dwell there also: the rest of the people also cast lots to bring one of ten to dwell in Jerusalem the holy city." },
    ],
    [
      { reference: "Genesis 23:1", text: "This following immediately upon the account of the offering up of Isaac, led many of the Jewish writers to conclude, that Isaac was when thirty seven years of age, as he must be when Sarah his mother was one hundred and twenty seven, for he was born when she was ninety years of age." },
      { reference: "Nehemiah 12:1", text: "Who went up from the captivity in Babylon to Jerusalem with them; the one was the prince, the other the high priest, the same with Joshua the high priest, Zechariah 3:1, the names of the priests are given in this and the six following verses: Seraiah, Jeremiah, Ezra." },
    ],
    [
      { reference: "Genesis 24:1", text: "Being now one hundred and forty years of age, for as he was an hundred years old when Isaac was born, and Isaac was forty years of age when he married Rebekah, which was at this time, Abraham must be of the age mentioned, see Genesis 21:5; and the Lord had blessed Abraham in all things." },
      { reference: "Nehemiah 13:1", text: "Not when the wall of the city was dedicated, nor quickly after; for it cannot be thought that people should be so corrupted so soon as this chapter shows." },
    ],
    [
      { reference: "Genesis 25:1", text: "Three years after the death of Sarah, and when his son Isaac was married, and he alone, and now one hundred and forty years of age: and her name was Keturah; who she was, or of what family, is not said. An Arabic writer says she was a daughter of the king of the Turks." },
      { reference: "Esther 1:1", text: "Who he was is not easy to say; almost all the kings of Persia are so named by one or another writer. He cannot be the Ahasuerus in Daniel 9:1, he was Astyages, the father of Cyaxares or Darius the Mede." },
    ],
    [
      { reference: "Genesis 26:1", text: "In the land of Canaan, as the Targum of Jonathan expresses it; besides the first famine that was in the days of Abraham; of which see Genesis 12:10; which was an hundred years before this; and Isaac went unto Abimelech king of the Philistines, unto Gerar; where his father Abraham had sojourned before he was born." },
      { reference: "Esther 2:1", text: "Which went off with his wine, and so was quickly after, a few days at most, unless this can be understood as after the expedition of Xerxes into Greece, from whence he returned to Shushan, in the seventh year of his reign." },
    ],
    [
      { reference: "Genesis 27:1", text: "He is generally thought to be about one hundred and thirty seven years of age at this time, which was just the age of his brother Ishmael when he died, Genesis 25:16; and might put him in mind of his own death as near at hand." },
      { reference: "Esther 3:1", text: "After the marriage of Esther, and the discovery of the conspiracy to take away the king's life, five years after, as Aben Ezra observe, at least more than four years, for so it appears from Esther 3:7 did King Ahasuerus promote Haman the son of Hammedatha the Agagite." },
    ],
    [
      { reference: "Genesis 28:1", text: "Or therefore, because of what Rebekah had said to him, related in the latter part of the preceding chapter, he sent for Jacob to come to him from his tent or apartment where he was, or from the field where he was keeping the flocks." },
      { reference: "Esther 4:1", text: "By the king, at the instigation of Haman, against the Jews; which he came to the knowledge of, either by some of the conflicts or by common fame, or on the sight of the edicts which were published in Shushan." },
    ],
    [
      { reference: "Genesis 29:1", text: "After the above vow at Bethel, and having had some intimation that what he desired would be granted him; or \"he lift up his feet\", which not only shows that he walked afoot, but that he went on his journey with great cheerfulness." },
      { reference: "Esther 5:1", text: "Of the fast; though the former Targum paraphrases it the third day of the passover, the sixteenth of Nisan,, though it is probable this was nearer the time fixed for the destruction of the Jews, see Esther 8:9, yet the Jews have fixed the fast of Esther on that very day, the thirteenth of Adar: that Esther put on her royal apparel." },
    ],
    [
      { reference: "Genesis 30:1", text: "In the space of three or four years after marriage, and when her sister Leah had had four sons: Rachel envied her sister; the honour she had of bearing children, and the pleasure in nursing and bringing them up, when she lay under the reproach of barrenness: or, \"she emulated her sisters\"." },
      { reference: "Esther 6:1", text: "The night after he had been at Esther's banquet, which it might be thought would rather have caused sleep; and therefore Jarchi calls it a miracle." },
    ],
    [
      { reference: "Genesis 31:1", text: "That is, Jacob, as is expressed in the Septuagint and Syriac versions, either with his own ears, overhearing their discourse in their tents, or in the field, or from the report of others, his wives or some of his friends, who thought proper to acquaint him with it." },
      { reference: "Esther 7:1", text: "Or, \"to drink with her\", that is, wine; for in the next verse it is called a banquet of wine; so they did according to the invitation the queen had given them, Esther 5:8." },
    ],
    [
      { reference: "Genesis 32:1", text: "From Gilead towards the land of Canaan: and the angels of God met him; to comfort and help him, to protect and defend him, to keep him in all his ways, that nothing hurt him, Psalms 91:11; these are ministering spirits sent forth by God to minister to his people, the heirs of salvation; and such an one Jacob." },
      { reference: "Esther 8:1", text: "That, and all the goods in it, and estate belonging to it; which being confiscated to the king, he gave to Esther, who would have been the sufferer, had his scheme taken place; so the Targum adds, \"and the men of his house, and all his treasures, and all his riches:\" and Mordecai came before the king." },
    ],
  ],
  // February
  [
    [
      { reference: "Genesis 33:1", text: "After he had passed over the brook, and was come to his wives and children; which was done either accidentally or on purpose, to see if he could espy his brother coming: some think this denotes his cheerfulness and courage, and that he was now not distressed and dejected, as he had been before." },
      { reference: "Esther 9:1", text: "Of which see Esther 3:13, when the king's commandment and his decree drew near to be put in execution; even both his commandments and decrees, the one empowering the enemies of the Jews on that day to destroy them, and the other empowering the Jews to act both defensively and offensively against their enemies." },
    ],
    [
      { reference: "Genesis 34:1", text: "Who is supposed to be at this time about fourteen or fifteen years of age: for that she was but about nine or ten years old is not to be credited, as some compute it." },
      { reference: "Job 1:1", text: "Of the signification of his name, see the introduction to the book. The place where he dwelt had its name not from Uz, a descendant of Shem, Genesis 10:23 but from Uz, a son of Nahor, brother to Abraham, Genesis 22:21 unless it can be thought to be so called from Uz, of the children of Seir, in the land of Edom." },
    ],
    [
      { reference: "Genesis 35:1", text: "When he was in great distress, on account of the slaughter of the Shechemites by his sons, not knowing what step to take, or course to steer for the safety of him and his family." },
      { reference: "Job 2:1", text: "When good men, professors of religion, met together by agreement to worship the Lord; the Targum calls them companies of angels, interpreting the words of them, and of their standing before the Lord, as most interpreters do; how long this time of their meeting was from the former cannot be said, probably but a few days, a week or fortnight at most." },
    ],
    [
      { reference: "Genesis 37:1", text: "And this stands opposed unto, and is distinguished from the case and circumstances of Esau and his posterity, expressed in the preceding chapter, who dwelt in the land of their possession, not as strangers and sojourners, as Jacob and his seed, but as lords and proprietors; and so these words may be introduced and read in connection with the former history." },
      { reference: "Job 3:1", text: "Order to speak, and began to speak of his troubles and afflictions, and the sense he had of them; for though, this phrase may sometimes signify to speak aloud, clearly and distinctly, and with great freedom and boldness, yet here it seems to design no more than beginning to speak, or breaking silence after it had been long kept." },
    ],
    [
      { reference: "Genesis 38:1", text: "This some refer to the time of Jacob's coming from Padanaram into Canaan, soon after he came to Shechem, and before the affair of Dinah." },
      { reference: "Job 4:1", text: "When Job was done cursing his day, and had finished his doleful ditty on that subject, then Eliphaz took the opportunity of speaking, not being able to bear any longer with Job and his behaviour under his afflictions; Eliphaz was one of Job's three friends that came to visit him, Job 2:11." },
    ],
    [
      { reference: "Genesis 39:1", text: "By the Ishmaelites, Genesis 37:28; as in a following clause: and Potiphar an officer of Pharaoh, captain of the guard, an Egyptian; as his name also shows, which signifies the fruit of Pot or Phut, that is, the son or grandson of one of that name." },
      { reference: "Job 5:1", text: "That is, call upon God, which, if seriously, and not ironically spoken, was good advice; God is to be called upon, and especially in times of trouble; and invocation is to be made in faith, in sincerity, and with fervency, and to be accompanied with confession of sin, and repentance for it." },
    ],
    [
      { reference: "Genesis 40:1", text: "After Joseph had been accused and cast into prison, where he had been for some time: that the butler of the king of Egypt and his baker had offended their lord the king of Egypt; committed some fault, at least were accused of one, which raised his displeasure at them." },
      { reference: "Job 6:1", text: "Though Eliphaz thought his speech was unanswerable, being, as he and his friends judged, unquestionably true, and the fruit of strict, laborious, and diligent search and inquiry; or, \"then Job answered\", as the same particle is rendered, Job 4:1; after he had heard Eliphaz out." },
    ],
    [
      { reference: "Genesis 41:1", text: "It is not a clear case, as Aben Ezra observes, from whence these years are to be reckoned, whether from the time of Joseph's being put into prison, or from the time that the chief butler was taken out of it; the latter seems more probable, and better connects this and the preceding chapter." },
      { reference: "Job 7:1", text: "There is a set time for his coming into the world, for his continuance in it, and for his going out of it; this is to man \"on earth\", with respect to his being and abode here, not in the other world or future state: not in heaven; there is no certain limited time for man there, but an eternity." },
    ],
    [
      { reference: "Genesis 42:1", text: "That is, to be sold there, or otherwise it being there, unless it could be bought, would have been of no avail to foreigners; wherefore the Septuagint version is, that there was a sale there, a sale of corn." },
      { reference: "Job 8:1", text: "This was the second of Job's friends that came to visit him, Job 2:11; and is mentioned next to Eliphaz there, and takes his turn in this controversy in the same side; which no doubt was agreed upon among themselves, as well as the part each should bear, and the general sentiment they should pursue, which was the same in them all." },
    ],
    [
      { reference: "Genesis 43:1", text: "In the land of Canaan; it increased yet more and more: this is observed for the sake of what follows, showing the reason and necessity of Jacob's sons taking a second journey into Egypt." },
      { reference: "Job 9:1", text: "Without taking notice of Bildad's harsh expressions and severe censures, or his unfriendliness to him; he enters directly into the argument, grants some things, confutes others, and defends himself and his conduct." },
    ],
    [
      { reference: "Genesis 44:1", text: "Whom the Targum of Jonathan again calls Manasseh, the eldest son of Joseph: saying, fill the men's sacks with food, as much as they can carry; this he ordered out of his great affection for them, and that his father and his family might have sufficient supply in this time of famine: and put every man's money in his sack's mouth." },
      { reference: "Job 10:1", text: "And yet nothing of a temporal blessing is more desirable than life; every man, generally speaking, is desirous of life, and of a long life too; soul and body are near and intimate companions, and are usually loath to part; but Job was weary of his life, willing to part with it, and longed to be rid of it." },
    ],
    [
      { reference: "Genesis 45:1", text: "That he should not weep, as the Targum of Jonathan adds; at least he could not much longer refrain from tears, such an effect Judah's speech had on his passions: before all them that stood before him." },
      { reference: "Job 11:1", text: "The third of Job's friends, that came to visit him,; and who perhaps might be the youngest, since his turn was to speak last; and he appears to have less modesty and prudence, and more fire and heat in him; than his other friends." },
    ],
    [
      { reference: "Genesis 46:1", text: "Set forward in it immediately, as soon as possible after he had resolved to take it, and with him he took all his children and grandchildren, and all his cattle and goods." },
      { reference: "Job 12:1", text: "In this and the two following chapter Job makes answer to Zophar's discourse in the former; who having represented him as an ignorant man, he resents it, and begins his defence with a biting sarcasm on him and his friends, as being self-conceited, and having an high opinion of their own wisdom, as if none had any but themselves, Job 12:1." },
    ],
    [
      { reference: "Genesis 47:1", text: "After he had been with his father, had had an interview with him, and had took his leave of him for a time, he came to Pharaoh's court: and said, my father, and my brethren, and their flocks, and their herds, and all that they have, are come out of the land of Canaan." },
      { reference: "Job 13:1", text: "Or \"all those things\" he had been discoursing of, concerning the wisdom and power of God, and his friends also; some of these he had seen instances of, he had been an eyewitness of them, and could give an ocular testimony to them." },
    ],
    [
      { reference: "Genesis 48:1", text: "Some little time after Jacob had sent for Joseph, and conversed with him about his burial in the land of Canaan, and took an oath to bury him there, for then the time drew nigh that he must die: that one told Joseph, behold, thy father is sick." },
      { reference: "Job 14:1", text: "Man, Adam; not the first man, so called, for he was made and created out of the dust of the earth, and not born of a woman; the woman was made out of him, and not he of her; \"earthly man\", as Mr. Broughton translates it, as every descendant of Adam is." },
    ],
    [
      { reference: "Genesis 49:1", text: "Who either were near at hand, and within call at the time Joseph came to visit him, or if at a distance, and at another time, he sent a messenger or messengers to them to come unto him: and said, gather yourselves together." },
      { reference: "Job 15:1", text: "Or, who was of Teman, as the Targum, the first of Job's friends and comforters, the oldest of them, who first began the dispute with him; which was carried on by his two other companions, who had spoken in their turns; and now in course it fell to him to answer a second time, as he here does, and said, as follows." },
    ],
    [
      { reference: "Genesis 50:1", text: "Laid his own face to the cold face and pale cheeks of his dead father, out of his tender affection for him, and grief at parting with him; this shows that Joseph had been present from the time his father sent for him, and all the while he had been blessing the tribes, and giving orders about his funeral." },
      { reference: "Job 16:1", text: "This chapter and the following contain Job's reply to the preceding discourse of Eliphaz, in which he complains of the conversation of his friends, as unprofitable, uncomfortable, vain, empty, and without any foundation, Job 16:1; and intimates that were they in his case and circumstances, tie should behave in another manner towards them, not mock at them, but comfort them, Job 16:4." },
    ],
    [
      { reference: "Exodus 1:1", text: "Of the twelve patriarchs, the sons of Jacob, who were heads of the twelve tribes, whose names are here given; since the historian is about to give an account of their coming out of Egypt, and that it might be observed how greatly they increased in it, and how exactly the promise to Abraham, of the multiplication of his seed, was fulfilled." },
      { reference: "Job 18:1", text: "Who, next to Eliphaz, spoke before, and now in his turn attacks Job a second time, and more roughly and severely than before; now he gives him no advice or counsel, nor any instructions and exhortations for his good, nor suggests that it might be better times with him again, as he had done before." },
    ],
    [
      { reference: "Exodus 2:1", text: "This man was Amram, the son of Kohath, and grandson of Levi, as appears from Exodus 6:18 and took to wife a daughter of Levi; one of the same house, family, or tribe; which was proper, that the tribes might be kept distinct: this was Jochebed, said to be his father's sister,." },
      { reference: "Job 19:1", text: "Having heard Bildad out, without giving him any interruption; and when he had finished his oration, he rose up in his own defence, and put in his answer as follows." },
    ],
    [
      { reference: "Exodus 3:1", text: "Who was either the same with Reuel or Raguel, spoken of in the preceding chapter; or, as others think, a son of his, the father being now dead; seeing it was now forty years since Moses came into Midian, Acts 7:30." },
      { reference: "Job 20:1", text: "Notwithstanding the sad distressed condition Job was in, an account of which is given in the preceding chapter, enough to pierce a heart of stone, notwithstanding his earnest request to his friends to have pity on him, and notwithstanding the noble confession of his faith he had made, which showed him to be a good man." },
    ],
    [
      { reference: "Exodus 4:1", text: "In reference to what Jehovah had declared to him in the latter end of the preceding chapter: but, behold, they will not believe me, nor hearken to my voice; this seems to contradict what God had said to him, Exodus 3:18 that they would hearken to his voice." },
      { reference: "Job 21:1", text: "In reply to what Zophar had asserted, concerning the prosperity of the wicked being only for a short time, Job 20:5; the contrary to which he most clearly proves, and that in many instances their prosperity continues as long as they live; that they die in it, and it is enjoyed by their posterity after them." },
    ],
    [
      { reference: "Exodus 5:1", text: "Whose name, some say, was Cenchres, others Amenophis, according to Manetho and Chaeremon; went into Pharaoh's palace, and being introduced by the proper officer at court for that purpose, addressed him in the following manner: thus saith the Lord God of Israel: as ambassadors of him, who is King of kings, and Lord of lords." },
      { reference: "Job 22:1", text: "As Eliphaz was the first that entered the discussion with Job, being perhaps the oldest man, and might be reckoned the wisest, so he gives the lead in every course of disputation." },
    ],
    [
      { reference: "Exodus 6:1", text: "In answer to the questions put to him, and the expostulations made with him: now shalt thou see what I will do to Pharaoh: in inflicting punishments on him: for with a strong hand shall he let them go; being forced to it by the mighty hand of God upon him; and it is by some rendered, \"because of a strong hand\"." },
      { reference: "Job 23:1", text: "In reply to Eliphaz; for though he does not direct his discourse to him, nor take any notice of his friends; yet, as a proof of his innocence, against his and their accusations and charges, he desires no other than to have his cause laid before God himself, by whom he had no doubt he should be acquitted." },
    ],
    [
      { reference: "Exodus 7:1", text: "In answer to his objection, taken from his own meanness, and the majesty of Pharaoh, and from his want of readiness and freedom of expression: see; take notice of, observe what I am about to say: I have made thee a god to Pharaoh; not a god by nature, but made so." },
      { reference: "Job 24:1", text: "Which seems to be an inference deduced from what he had said in Job 23:14; that since all things are appointed by God, and his appointments are punctually performed by him, the times of his carrying his purposes and decrees into execution cannot be hidden from him." },
    ],
    [
      { reference: "Exodus 8:1", text: "Either whilst the plague upon the waters continued, or immediately upon the removal of it: go unto Pharaoh, and say unto him, thus saith the Lord, let my people go, that they may serve me; mentioning neither time nor place, where, when, and how long they should serve him, for which their dismission was required, but insist on it in general." },
      { reference: "Job 25:1", text: "Not to what Job had just now delivered, in order to disprove that, that men, guilty of the grossest crimes, often go unpunished in this life, and prosper and succeed, and die in peace and quietness, as other men." },
    ],
    [
      { reference: "Exodus 9:1", text: "The same day the plague of the flies was removed: go in unto Pharaoh boldly, without any fear of him or his court: and tell him, thus saith the Lord God of the Hebrews." },
      { reference: "Job 27:1", text: "Having finished his discourse concerning the worlds and ways of God, and the display of his majesty, power, and glory, in them, he pauses awhile, waiting for Zophar, whose turn was next to rise up, and make a reply to him." },
    ],
    [
      { reference: "Exodus 10:1", text: "Or, as some render it, \"though I have hardened his heart\"; or otherwise it would seem rather to be a reason he should not go, than why he should; at least it would be discouraging, and he might object to what purpose should he go, it would be in vain, no end would be answered by it." },
      { reference: "Job 28:1", text: "Silver is mentioned first, not because the most valuable, for gold is preferable to it, as brass is to iron, and yet iron is mentioned first in Job 28:2; but because silver might be first known, or was first in use, especially in the coinage of money." },
    ],
    [
      { reference: "Exodus 11:1", text: "While in the presence of Pharaoh, by a secret impulse upon his mind; or he had said, which some refer as far back as to his appearance to him in Midian, Exodus 4:23, which is too remote; rather it refers to the last time he went to Pharaoh, being sent for by him." },
      { reference: "Job 29:1", text: "Or \"added to take it up\", that is, he took it up again, and went on with his discourse; he made a pause for awhile, waiting to observe whether any of his three friends would return an answer to what he had said." },
    ],
  ],
  // March
  [
    [
      { reference: "Exodus 12:21", text: "Not in age but in office, who were either heads of families, or at least principal men in the tribes; which explains in what manner he was to speak to the congregation of Israel, and convey to them the will of God concerning the observation of these feasts, Exodus 12:3, and said unto them, draw out." },
      { reference: "Job 30:1", text: "Meaning not his three friends, who were men in years, and were not, at least all of them, younger than he, see Job 15:10; nor were they of such a mean extraction, and such low-lived creatures, and of such characters as here described; with such Job would never have held a correspondence in the time of his prosperity." },
    ],
    [
      { reference: "Exodus 13:1", text: "This chapter begins with an order to sanctify or set apart the firstborn of man and beast to the Lord, Exodus 13:1 and the people of Israel are charged to keep the feast of unleavened bread in its season, from year to year, when they came into the land of Canaan, the reason of which they were to acquaint their children." },
      { reference: "Job 31:1", text: "Not to look upon a woman, and wantonly gaze at her beauty, lest his heart should be drawn thereby to lust after her; for the eyes are inlets to many sins, and particularly to uncleanness, of which there have been instances, both in bad men and good men, Genesis 34:2." },
    ],
    [
      { reference: "Exodus 14:1", text: "Out of the pillar of the cloud in which he went before them; either while they were at Etham, or when journeying from thence, and a little before they turned off to the right, as they were now directed: saying; as follows." },
      { reference: "Job 32:1", text: "His three friends, Eliphaz the Temanite, Bildad the Shuhite, and Zophar the Naamathite, who came to visit and comfort him under his afflictions; but unawares were led into a controversy with him, occasioned by some rash and impatient expressions of his; which controversy had been carried on between them a considerable time, but now dropped." },
    ],
    [
      { reference: "Exodus 15:1", text: "Which is the first song recorded in Scripture, though no doubt before this time songs of praise were sung to the Lord; the people of God having occasion in all ages more or less to sing his praises." },
      { reference: "Job 33:1", text: "In the preceding chapter, Elihu directed his discourse to the three friends of Job chiefly, here to Job himself, and that by name; which none of his friends in all their discourses ever used." },
    ],
    [
      { reference: "Exodus 16:1", text: "And came again to the Red sea, as appears from Numbers 33:10 perhaps to some bay or creek of it, which ran up from it, and lay in their way, and where for a short time they encamped to look at it, and recollect what had been done for them in bringing them through it." },
      { reference: "Job 34:1", text: "It is reasonable to suppose that Elihu made a considerable pause, to see whether Job would make any reply to what he had delivered, or object to what he had said; which he gave him free liberty to do, if he had anything upon his mind." },
    ],
    [
      { reference: "Exodus 17:1", text: "Where they had stayed some time, at least a week, as it should seem, from the gathering the manna there six days, and resting on the seventh: after their journeys." },
      { reference: "Job 35:1", text: "Elihu very probably paused awhile, and waited to observe whether any of the company would rise up, and either contradict and refute what he had said, or declare their assent unto it and approbation of it; or rather to see whether Job would make any reply or not." },
    ],
    [
      { reference: "Exodus 18:1", text: "The Targums of Onkelos and Jonathan call him the prince of Midian, and so the word is rendered in some versions; whose daughter Moses had married, and so was his father-in-law, of which see more in Exodus 2:16. heard of all that God had done for Moses, and for Israel his people." },
      { reference: "Job 36:1", text: "Or \"added\" what follows to his former discourses; pausing a while to see whether Job would make any reply to what he had already said; but perceiving he had no inclination to do it, and having more upon his mind to deliver, went on with his discourse." },
    ],
    [
      { reference: "Exodus 19:1", text: "Which was the month Sivan, and answers to part of May and part of June: the same day came they into the wilderness of Sinai; which had its name from the mountain situated in it, and that from the bushes which grew upon it. Justin calls it Synan, which he says Moses occupied, and Strabo, Sinnan." },
      { reference: "Job 37:1", text: "At the greatness and majesty of God, not only as displayed in those works of his before observed, but as displayed in those he was about to speak of: such terrible majesty is there with God, that all rational creatures tremble at it." },
    ],
    [
      { reference: "Exodus 20:1", text: "Which follow, commonly called the decalogue, or ten commands; a system or body of laws, selected and adapted to the case and circumstances of the people of Israel; striking at such sins as they were most addicted to, and they were under the greatest temptation of falling into the commission of; to prevent which, the observation of these laws was enjoined them." },
      { reference: "Job 38:1", text: "As soon as Elihu had done speaking, who saw the tempest rising, and gave hints of it, Job 37:2; and hastened to finish his discourse. This was raised to give notice of the Lord being about to appear, and to display his majesty, and to command reverence and attention." },
    ],
    [
      { reference: "Exodus 21:1", text: "The judicial laws respecting the civil state of the people of Israel, so called because they are founded on justice and equity, and are according to the judgment of God, whose judgment is according to truth." },
      { reference: "Job 39:1", text: "Which creatures are so called, because they dwell among the rocks and run upon them; and though their heads are loaded with a vast burden of horns upon them, yet can so poise themselves, as with the greatest swiftness, to leap from mountain to mountain, as Pliny says." },
    ],
    [
      { reference: "Exodus 22:1", text: "In which the substance of men chiefly lay in those times, and particularly the people of Israel, who were now come out of Egypt, with their flocks and herds, and these lying near together, were the more liable to be stolen." },
      { reference: "Job 40:1", text: "The Lord having discoursed largely of the works of nature, in order to reconcile the mind of Job to his works of providence, stopped and made a pause for a little space, that Job might answer if he thought fit; but he being entirely silent, the Lord began again: and said; as follows." },
    ],
    [
      { reference: "Exodus 23:1", text: "Of a neighbour, or of any man whatever, either secretly by private slanders, whispers, backbiting and tale bearing, by innuendos, detracting from his good name and credit, suggesting things false and wicked concerning him; or publicly in a court of judicature, bringing a false accusation, laying a false charge, and bearing a false testimony against him." },
      { reference: "Job 41:1", text: "That is, draw it out of the sea or river as anglers draw out smaller fishes with a line or hook? the question suggests it cannot be done; whether by the \"leviathan\" is meant the whale, which was the most generally received notion; or the crocodile, as Bochart, who has been followed by many." },
    ],
    [
      { reference: "Exodus 24:1", text: "Who said? no doubt a divine Person, and yet what this Person said is, come up unto the Lord; meaning either to himself, or one divine Person called to Moses to come up to another: according to the Targum of Jonathan, it was Michael, the prince of wisdom; not a created angel, but the eternal Word, Wisdom, and Son of God." },
      { reference: "Job 42:1", text: "For though he had said he would answer no more, Job 40:5; yet he might mean not in the manner he had, complaining of God and justifying himself; besides he might change his mind without any imputation of falsehood or a lie; see Jeremiah 20:9." },
    ],
    [
      { reference: "Exodus 25:1", text: "In this chapter an order is given for a freewill offering towards various things for the worship and service of God, and the materials to be offered, which would be useful and acceptable, are mentioned particularly, Exodus 25:1, as also another order to build a sanctuary for God, after a model that he would give, Exodus 25:8." },
      { reference: "Proverbs 1:1", text: "Who is said to make three thousand proverbs, 1 Kings 4:32; but whether any of them are contained in this book cannot be said: however, it is certain that they are not all in it, since, if you except the first \"nine\" chapters, which are the introduction to the Proverbs, there are but six hundred and fifty-nine verses in it." },
    ],
    [
      { reference: "Exodus 26:1", text: "Which he was ordered to make before, the pattern of which was shown him in the mount: this was an habitation for God to dwell in, as the word properly signifies, and into which the furniture before described was to be put." },
      { reference: "Proverbs 2:1", text: "These are either the continuation of the words of Solomon to his son Rehoboam; or to anyone that came to him for instruction, or was within the reach of being taught by him; whom he addresses in this tender and affectionate manner, in order to gain his attention to what he was about to say." },
    ],
    [
      { reference: "Exodus 27:1", text: "This is a different altar from that made of earth before the tabernacle was built, Exodus 20:24 and from the altar of incense, Exodus 30:1 this was to offer burnt offerings on, and was placed at the door of the tabernacle, in the court of the people, where they brought their sacrifices to the priests to offer for them." },
      { reference: "Proverbs 3:1", text: "Or, \"doctrine\"; the doctrine of Christ, the Gospel, and the several truths of it; which, being of the utmost moment and importance, should be kept in memory, and not let slip, or be in the least slighted and neglected; see Hebrews 2:1; but let thine heart keep my commandments." },
    ],
    [
      { reference: "Exodus 28:1", text: "Moses is bid to fetch or send for Aaron and his sons to him: or \"cause\" them to \"draw near\" to him, and stand before him, that he might in the name of the Lord, and by his authority, distinguish and separate them from among the children of Israel." },
      { reference: "Proverbs 4:1", text: "Either of God their father, as Gersom interprets it; or rather of Solomon their father: and so he recommends his instruction from the relation he stood in to them; for, since he was their father, he would give them no bad instruction; and, since they were his children, they ought to receive it." },
    ],
    [
      { reference: "Exodus 29:1", text: "To Aaron and his sons: to \"hallow\" them; to sanctify them, set them apart, and consecrate them: to minister unto me in the priest's office; for which the Lord had appointed them, to which he had chose, called, and separated them: take one young bullock, and two rams without blemish." },
      { reference: "Proverbs 5:1", text: "Not the wisdom of the world or of the flesh, worldly wisdom and carnal policy; but spiritual and evangelical wisdom; such as one that is greater than Solomon has in him, even Christ; \"for in him are all the treasures of wisdom and knowledge\", Colossians 2:3; and which he teaches and communicates to others, even all proper instructions for conduct in life." },
    ],
    [
      { reference: "Exodus 30:1", text: "The Targums of Onkelos and Jonathan call it incense of spices, properly enough, for it was made of various spices; of which see Exodus 30:34 and this was necessary on a natural and civil account, to remove those ill smells from the sanctuary, occasioned by the number of beasts continually slain in it." },
      { reference: "Proverbs 6:1", text: "To another; hast engaged thyself by promise or bond, or both, to pay a debt for him, if he is not able, or if required; or hast laid thyself under obligation to any, to see the debt of another paid; if thou hast stricken thy hand with a stranger; or \"to\" him; whom thou knowest not, and to whom thou owest nothing." },
    ],
    [
      { reference: "Exodus 31:1", text: "After the Lord had given Moses instructions about building a tabernacle, the model of which he had shown him, and what should be the furniture of it, who should minister in it, and what clothes they should wear, he acquaints him that he had provided artificers for this service." },
      { reference: "Proverbs 7:1", text: "Doctrines and instructions; which, as a father to a son, or a master to his scholars, he had delivered; these he would have him observe and attend to; and lay up my commandments with thee: as a treasure in his heart, to be brought out upon occasion." },
    ],
    [
      { reference: "Exodus 32:1", text: "The time, according to the Targum of Jonathan, being elapsed, which he had fixed for his descent, and through a misreckoning, as Jarchi suggests; they taking the day of his going up to be one of the forty days, at the end of which he was to return, whereas he meant forty complete days." },
      { reference: "Proverbs 8:1", text: "Christ, who is the Wisdom of God;; and which clearly appears from his subsistence with the Father, his eternal existence, and from many personal properties, characters, and actions ascribed to him throughout the whole of this chapter, and in the following." },
    ],
    [
      { reference: "Exodus 33:1", text: "Not from the place where Moses was, which was the top of the mount, but where the camp of Israel was, at the bottom of the mount; where they had lain encamped some time, but were now ordered to proceed on their journey: thou, and the people which thou hast brought up out of the land of Egypt." },
      { reference: "Proverbs 9:1", text: "Or \"Wisdoms\": of which see Proverbs 1:20; Christ, the Wisdom of God, is meant, in whom and from whom all wisdom is. Various are the opinions concerning this house built by him. Some take it to be the whole circle of sciences, and the seven pillars to be the seven liberal ones, as Aben Ezra." },
    ],
    [
      { reference: "Exodus 34:1", text: "Out of the cloudy pillar, at the door of the tabernacle, where he had been conversing with him in the most friendly manner, as related in the preceding chapter: hew thee two tables of stone like unto the first." },
      { reference: "Proverbs 10:1", text: "This title is repeated from Proverbs 1:1; and very properly stands here; since here begin those pithy sentences of Solomon, which bear the name of proverbs; the preceding chapters being a sort of preface or introduction to them." },
    ],
    [
      { reference: "Exodus 35:1", text: "According to Jarchi, on the morrow after the day of atonement; that is, the next day after his descent from the mount, being desirous of setting about the building of the tabernacle, and making all things appertaining to it as soon as possible; which had been retarded through the sin of the golden calf, and making reconciliation for that." },
      { reference: "Proverbs 11:1", text: "Under which are included all false weights and measures, and all fraudulent practices in commerce and dealing; which are forbidden by the Lord, and are abominable to him, as being injurious to the estates and properties of men: and more especially must be abominable in professors of religion, as being contrary to the grace of God." },
    ],
    [
      { reference: "Exodus 36:1", text: "Or every ingenious artificer under them: when they began to work is not precisely said, but it is very probable they set about it directly, as soon as they were furnished with materials for it, nor is it said where they wrought." },
      { reference: "Proverbs 12:1", text: "That loves the instruction of Wisdom, or Christ, Proverbs 4:13; the means of instruction, the Scriptures, which are profitable for instruction in righteousness, and are written for our learning; the Gospel, which instructs into the person, office, and grace of Christ; the ministers of the word, who are so many instructors in Christ." },
    ],
    [
      { reference: "Exodus 37:1", text: "Jarchi says, because he gave his mind to this work more than the rest of the wise men, it is called by his name. It is a notion of some Jewish writers that the ark was made by Bezaleel, without the help of others; but there is no sufficient reason to be given for it." },
      { reference: "Proverbs 13:1", text: "As he should, and has good reason to do; since it must be cordial, faithful, and disinterested, as well as the effect of age and experience. He \"asks for it\" and \"loves\" it, as Jarchi supplies the text; he likes and approves of it, is well pleased with it, and delights in it; seeing it tends to his profit and advantage." },
    ],
    [
      { reference: "Exodus 38:1", text: "That is, Bezaleel made it, or it was made by his direction, he having the care and oversight of it, wherefore the making of it is ascribed to him, 2 Chronicles 1:5 the account of this, its horns, vessels, rings, and staves, is carried on to Exodus 38:2." },
      { reference: "Proverbs 14:1", text: "Not only by her fruitfulness, as Leah and Rachel built up the house of Israel; but by her good housewifery, prudent economy; looking well to the ways of her household; guiding the affairs of her house with discretion; keeping all things in a good decorum; and bringing up her children in virtue, and in the fear and admonition of the Lord." },
    ],
    [
      { reference: "Exodus 39:1", text: "Jarchi observes that there is no mention made of linen, because these were not the priestly garments in which there was linen; but these were they with which they covered the vessels of the sanctuary when they journeyed; and so says Aben Ezra." },
      { reference: "Proverbs 15:1", text: "Mild words, gentle expressions, delivered with kindness and tenderness, humility and submission; these will work upon a man's passions, weaken his resentments, and break and scatter the storm of wrath raised in his breast, just breaking forth in a very boisterous and blustering manner; so high winds are sometimes laid by soft showers. Thus the Ephraimites were pacified by Gideon's mild answer." },
    ],
    [
      { reference: "Exodus 40:1", text: "When the tabernacle, and the work of it, were finished, and he had taken a survey of it, and everything belonging to it, which appeared to be done as was ordered: saying; as follows." },
      { reference: "Proverbs 16:1", text: "The sense of these words, according to our version, depends upon the next clause, and the meaning of the whole is, that a man can neither think nor speak without God: the \"orderings\" or \"marshallings of the heart\", as it may be rendered; that is, of the thoughts of the heart, which are generally irregular and confused." },
    ],
    [
      { reference: "Leviticus 1:1", text: "Or \"met him\", as the phrase is rendered in Numbers 23:4. The word arqyw, translated \"called\", the last letter of it is written in a very small character, to show, as the Jews say, that he met him accidentally, and unawares to Moses." },
      { reference: "Proverbs 17:1", text: "A small quantity of bread; a broken piece of bread, as the word signifies; which has been long broken off, and become \"dry\"; a dry crust of bread; old bread, as the Arabic version; an old, mouldy, dry piece of bread: and the word used has the signification of destruction in it: bread that has lost its taste and virtue." },
    ],
    [
      { reference: "Leviticus 2:1", text: "Or, \"when a soul\", and which Onkelos renders \"a man\", so called from his more noble part; and, as the Jews say, this word is used because the Minchah, or meat offering here spoken of, was a freewill offering, and was offered up with all the heart and soul." },
      { reference: "Proverbs 18:1", text: "Or, \"a separated man seeketh desire\"; his own desire, will, and pleasure. This is either to be understood in a good sense, of one that has a real and hearty desire after sound wisdom and knowledge, and seeks in the use of all proper means to attain it." },
    ],
  ],
  // April
  [
    [
      { reference: "Leviticus 4:1", text: "Continued to speak to him, or, after some pause made, proceeded to speak to him, and give things in commandment concerning the sin offering, what it should be, and for whom, as follows." },
      { reference: "Proverbs 19:1", text: "In the uprightness of his heart before God and men; who is sincere in the worship of God, and in the profession of his name, and walks in all the commandments and ordinances of the Lord blameless; and is upright, harmless, and inoffensive in his conversation with men; and studies to exercise a conscience void of offence to both, and continues herein." },
    ],
    [
      { reference: "Leviticus 5:1", text: "The soul is put for the person, and is particularly mentioned, as Ben Melech says, because possessed of will and desire: and hear the voice of swearing; or cursing, or adjuration." },
      { reference: "Proverbs 20:1", text: "Wine deceives a man; it not only overcomes him before he is aware, but it promises him a pleasure which it does not give; but, on the contrary, excessive drinking gives him pain, and so mocks him; yea, it exposes him to reproach and disgrace, and to the mockery and derision of others." },
    ],
    [
      { reference: "Leviticus 6:1", text: "Continuing his speech with him, for the same law of the trespass offering is still discoursed of, only with respect to different persons: saying: as follows." },
      { reference: "Proverbs 21:1", text: "The heart of every king, and all that is in it, his thoughts, counsels, purposes, and designs; the hearts of bad kings, as Pharaoh, whom the Lord hardened and softened at pleasure; the antichristian kings, into whose hearts he put it to give their kingdoms to the beast, Revelation 17:17; the hearts of good kings, as David, Solomon, Cyrus, and others." },
    ],
    [
      { reference: "Leviticus 7:1", text: "Or the various rites and rules to be observed at the offering of it: the persons for whom it was to be made are described in the two preceding chapters, Leviticus 5:1 both such that sinned through ignorance, and knowingly, and here the place and parts of the offering, and how to be disposed of, are declared: it is most holy." },
      { reference: "Proverbs 22:1", text: "The word \"good\" is not in the text, but is rightly supplied, as it is by the Targum, Septuagint, and Vulgate Latin versions; for it is not any name that is more eligible than riches; nor is it a need name among any sort of persons." },
    ],
    [
      { reference: "Leviticus 8:1", text: "The following section or paragraph, relating to the consecration of Aaron and his sons, was delivered, according to Jarchi, seven days before the setting up of the tabernacle; but to me it seems to have been delivered after the setting it up, since it was out of the tabernacle that the Lord said all those things recorded in the preceding chapters." },
      { reference: "Proverbs 23:1", text: "Either a supreme ruler, a king, or a subordinate ruler, a nobleman, a judge, a civil magistrate, a person of honour, dignity, and authority; and to sit at table with such is sometimes allowed, and is always reckoned an honour." },
    ],
    [
      { reference: "Leviticus 9:1", text: "When the seven days of consecration were ended, as Ben Gersom, the day following them, so soon was Aaron called to the execution of his office." },
      { reference: "Proverbs 24:1", text: "Or, \"men of evil\". Such who are addicted to evil, and given up to it, whose principles and practices are bad; such as are before described in the preceding chapter; gluttons and drunkards, men given to women and wine: envy not their present prosperity, or seeming pleasure they have in the gratification of their sensual appetites." },
    ],
    [
      { reference: "Leviticus 10:1", text: "His two eldest sons, as seems from Exodus 6:23: took either of them his censer; a vessel in which coals of fire were put, and incense upon them, and burnt it, and so it follows: and put fire therein, and put incense thereon." },
      { reference: "Proverbs 25:1", text: "These that follow to the end of the book, as well as those which go before. Here begins a \"third\", some say a \"fourth\" part of this book. The Targum and Syriac version read, \"these are also the deep proverbs of Solomon;\" and the Arabic version adds, \"the exposition of which is difficult;\" which the men Hezekiah king of Judah copied out." },
    ],
    [
      { reference: "Leviticus 11:1", text: "The one being the chief magistrate, and the other the high priest, and both concerned to see the following laws put into execution; according to Jarchi, the Lord spoke to Moses that he might speak to Aaron." },
      { reference: "Proverbs 26:1", text: "Which were very undesirable and unseasonable, yea, very hurtful to the fruits of the earth; and a great obstruction to the labourers in the harvest, and a hinderance to the gathering of it in; and were very rare and uncommon in Judea; it was even a miracle for thunder and rain to be in wheat harvest, 1 Samuel 12:17." },
    ],
    [
      { reference: "Leviticus 13:1", text: "Aaron is addressed again, though left out in the preceding law, because the laws concerning leprosy chiefly concerned the priests, whose business it was to judge of it, and cleanse from it." },
      { reference: "Proverbs 27:1", text: "Or, \"of tomorrow day\". Either of having a tomorrow, or of any future time; no man can assure himself of more than the present time; for, however desirable long life is, none can be certain of it; so says the poet." },
    ],
    [
      { reference: "Leviticus 14:1", text: "In order to deliver the same to Aaron, who, and the priests his successors, were chiefly to be concerned in the execution of the law given: saying; as follows." },
      { reference: "Proverbs 28:1", text: "Through the terrors of a guilty conscience, as in Cain and others; who fear where no immediate cause of fear is, are frightened with their own shadows; and as Gaal was with the shadow of the mountains, he took for an army of men, as his friend told him, Judges 9:36." },
    ],
    [
      { reference: "Leviticus 15:1", text: "Aaron is spoken to as well Moses, because some of these purifications, after mentioned, depended on the priest, as the affair of profluvious men and women, as Gersom observes: saying; as follows." },
      { reference: "Proverbs 29:1", text: "Or \"a man of reproofs\"; either a man that takes upon him to be a censurer and reprover of others, and is often at that work, and yet does those things himself which he censures and reproves in others; and therefore must have an impudent face and a hard heart a seared conscience and a stiff neck." },
    ],
    [
      { reference: "Leviticus 16:1", text: "That is, either immediately after their death, and so this chapter would have stood in its natural order next to the tenth; or else after the above laws concerning uncleanness on various accounts were delivered out, designed to prevent the people entering into the tabernacle defiled, whereby they would have incurred the penalty of death." },
      { reference: "Proverbs 30:1", text: "Here begins, according to Aben Ezra, the fourth part of this book; though, according to others, it is the fifth;; Who this Agur was is a matter of doubt; some of the Jewish writers, as Jarchi and Gersom, and likewise some Christian writers, take him to be Solomon himself, who calls himself Agur, which is said to signify \"a gatherer\"." },
    ],
    [
      { reference: "Leviticus 17:1", text: "In this chapter a law is given, ordering all sorts of persons, Israelites and sojourners, to bring their sacrifices to the door of the tabernacle of the congregation, on pain of being cut off, Leviticus 17:1; and a special and particular prohibition of sacrificing to devils is delivered out, Leviticus 17:7." },
      { reference: "Proverbs 31:1", text: "Not what were spoken by him, but what were spoken to him; or declaring what his mother said, as what follows shows; of this king we have no account elsewhere under this name." },
    ],
    [
      { reference: "Leviticus 18:1", text: "He continued speaking to him, after he had delivered to him the laws respecting the day of atonement, and the bringing of the sacrifices to the door of the tabernacle, and particularly concerning the Israelites not worshipping devils, as they had done in Egypt." },
      { reference: "Ecclesiastes 1:1", text: "Or the preacher's sermon. The whole book is one continued discourse, and an excellent one it is; consisting not of mere words, but of solid matter; of things of the greatest importance, clothed with words apt and acceptable, which the preacher sought out, Ecclesiastes 12:10." },
    ],
    [
      { reference: "Leviticus 19:1", text: "About the same, or quickly after he had delivered the above laws to him; and there are many in this chapter, which were before given, and here repeated: saying; as follows." },
      { reference: "Ecclesiastes 2:1", text: "He communed with his heart, he thought and reasoned within himself, and came to this resolution in his own mind; that since he could not find happiness in natural wisdom and knowledge, he would seek for it elsewhere, even in pleasure; in which, he observed, some men placed their happiness; or, however, sought for it there." },
    ],
    [
      { reference: "Leviticus 20:1", text: "After he had delivered the above laws to him in the preceding chapter, he added penalties, to many of them, or declared what punishment should be inflicted on the transgressors of them: saying; as follows." },
      { reference: "Ecclesiastes 3:1", text: "A set determined time, when everything shall come into being, how long it shall continue, and in what circumstances; all things that have been, are, or shall be, were foreordained by God, and he has determined the times before appointed for their being, duration, and end; which times and seasons he has in his own power." },
    ],
    [
      { reference: "Leviticus 21:1", text: "According to some Jewish writers this was said on the day the tabernacle was set up; no doubt it was delivered at the same time the above laws were given." },
      { reference: "Ecclesiastes 4:1", text: "The wise man, according to Aben Ezra, returned from the thought, which he had expressed in the latter part of the preceding chapter, that it was good for a man to rejoice in his works, and called it in; since he could not rejoice, when he considered the oppression and violence that were in the world." },
    ],
    [
      { reference: "Leviticus 22:1", text: "Immediately after he had spoken concerning blemishes in priests, and in a continued discourse signifying, that though priests that had blemishes might eat of the holy things, yet neither they, nor even such who had not any, if they were under legal impurity, might eat of them: saying; as follows." },
      { reference: "Ecclesiastes 5:1", text: "The house of the sanctuary of the Lord, the temple built by Solomon; and so any place of divine worship, where the word of God is preached, and his ordinances administered. The wise man, having observed many vanities under the sun, directs men to the house of God, where they might learn the nature of them, and how to avoid them." },
    ],
    [
      { reference: "Leviticus 23:1", text: "Much about the same time as before; and having delivered to him various laws concerning the holiness of the people of Israel, who were to serve him, and of the holiness of the priests, that were to minister in holy things to him, and of the purity and perfections of their sacrifices, he here appoints various times and seasons, for the more special worship and service of him." },
      { reference: "Ecclesiastes 6:1", text: "The Vulgate Latin version reads it, another evil; but wrongly, for the same is considered as before, the evil of covetousness; which is one of the evil things that come out of the heart of man." },
    ],
    [
      { reference: "Leviticus 24:1", text: "After he had delivered to him the laws concerning the purity of the priests, and the perfection of the sacrifices they were to offer, and concerning the feasts the people were to keep, he spoke to Moses of some other things which concerned both people and priests: saying; as follows." },
      { reference: "Ecclesiastes 7:1", text: "The word \"good\" is not in the text, but is rightly supplied, as it is by Jarchi; for of no other name can this be said; that which is not good cannot be better." },
    ],
    [
      { reference: "Leviticus 25:1", text: "Not when Moses was with the Lord on that mount forty days, but after he came down from thence, even after the tabernacle was set up, while the children of Israel where encamped about that mountain, and before they took their journey from thence." },
      { reference: "Ecclesiastes 8:1", text: "Who is as the first man, that was made upright, and was a wise man? not one of his sons. Or who is as the wise man, meaning himself? no man; he was the wisest of men; and yet he could not find out wisdom, and the reason of things, and the wickedness of folly, Ecclesiastes 7:25." },
    ],
    [
      { reference: "Leviticus 26:1", text: "Some of the Jewish writers, as Jarchi and Aben Ezra, think this law against idolatry is mentioned on account of the Israelite sold to a stranger, spoken of in the latter part of the preceding chapter, lest he should be drawn into idolatry;." },
      { reference: "Ecclesiastes 9:1", text: "What goes before, in the latter end of the preceding chapter, concerning the various providences of God, the difficulty of finding out the reasons of them, and the fruitlessness of attempting it; and also what follows, the work of Providence." },
    ],
    [
      { reference: "Leviticus 27:1", text: "After he had delivered the body of laws in the preceding chapter, which by the close of the last seem to have been finished; but here some rules and instructions concerning vows are given, which a man was not obliged to make, but which he did of his own freewill and good pleasure: saying; as follows." },
      { reference: "Ecclesiastes 10:1", text: "Such, as Jarchi observes, are in the winter season, which are weak and near to death, and get into precious ointment, prepared after the best manner, where they die, and corrupt and spoil it: or, \"flies of deaths\"; deadly ones, which have something in their nature poisonous and pernicious." },
    ],
    [
      { reference: "Numbers 1:1", text: "Which is different from the wilderness of Sin, Exodus 16:1; and had its name from the mountain so called, on which God gave the law of the decalogue, and where the Israelites had been encamped eleven months, Exodus 19:1; in the tabernacle of the congregation." },
      { reference: "Ecclesiastes 11:1", text: "As the wise man had often suggested that nothing was better for a man than to enjoy the good of his labour himself, he here advises to let others, the poor, have a share with him." },
    ],
    [
      { reference: "Numbers 2:1", text: "Very probably after the number of the children of Israel was taken, of which in the preceding chapter, and when the congregation of Israel with the tabernacle were about to set forward on their journey; and therefore directions are here given for their orderly and regular proceeding in it, in what form and manner they should both encamp and march; saying." },
      { reference: "Ecclesiastes 12:1", text: "Or \"Creators\"; as \"Makers\", Job 35:10; for more than one were concerned, as in the creation of all things in general, so of man in particular, Genesis 1:26; and these are neither more nor fewer than three; and are Father, Son, Spirit; the one God that has created men, Malachi 2:10." },
    ],
    [
      { reference: "Numbers 3:1", text: "The descendants of them, those of the former, who is named first, because the eldest, were priests, and those of the latter Levites, and who are not very plainly pointed at, but are included among the Amramites, Numbers 3:27; the posterity of Moses being very obscure, only Levites, and these not particularly named but swallowed up among the Kohathites." },
      { reference: "Song of Solomon 1:1", text: "Wrote by Solomon, king of Israel, as the \"amanuensis\" of the Holy Ghost; and not by Hezekiah and his men, as the Jews say: or, \"concerning Solomon\"; Christ, of whom Solomon was a type; see Song of Solomon 3:7; of his person, excellencies, love to his church, care of her, and concern for her." },
    ],
    [
      { reference: "Numbers 4:1", text: "After they had taken the number of the Levites, and made an exchange of the firstborn of Israel for them; and now they are ordered to number them a second time, and take out from them such as were fit for service: saying; as follows." },
      { reference: "Song of Solomon 2:1", text: "Whether Christ, or the church, is here speaking, is not certain: most of the Jewish writers, and some Christian interpreters, take them to be the words of the church, expressing the excellency of her grace, loveliness, and beauty, she had from Christ; and intimating also her being in the open fields, exposed to many dangers and enemies, and so needed his protection." },
    ],
    [
      { reference: "Numbers 5:1", text: "Jarchi says, what follows was said on the day the tabernacle was erected, but it seems rather to have been delivered after the several camps were formed, and the people numbered, when those that were unclean were ordered to be cast out of them: saying; as follows." },
      { reference: "Song of Solomon 3:1", text: "The day being not yet broke, the night of Jewish darkness still on the church, and the shadow of the ceremonial law as yet stretched upon her; and having some knowledge of Christ by types and prophecies, desires more, and seeks it in the use of means." },
    ],
    [
      { reference: "Numbers 6:1", text: "At the same time, or immediately after the law concerning the woman suspected of adultery was given; with which the following law concerning Nazarites may be thought to have a close connection, as some Jewish writers observe, women being concerned in it as well as men." },
      { reference: "Song of Solomon 4:1", text: "The same as in Song of Solomon 1:15; here repeated by Christ, to introduce the following commendation; to express the greatness of his love to his church; and show that he had the same opinion of her, and esteem for her, notwithstanding what had passed between that time and this; thou hast doves' eyes within thy locks; the same comparison,." },
    ],
    [
      { reference: "Numbers 7:1", text: "Not on the very exact day on which it was first reared up, for that was on the first day of the first month of the second year from the coming up of Israel out of Egypt, Exodus 40:17." },
      { reference: "Song of Solomon 5:1", text: "This verse should rather have concluded the preceding chapter, being Christ's answer to the church's request, which was speedily and exactly granted as she desired; which shows it was according to the will of Christ, and of which he informs her; for sometimes he is present, when it is not known he is: of the titles used, see Song of Solomon 4:8." },
    ],
  ],
  // May
  [
    [
      { reference: "Numbers 8:1", text: "Whether immediately after the offerings of the princes, or at another time, is not certain; Aben Ezra thinks it was in the night God spake unto him, because then the lamps were lighted and burning: saying; as follows." },
      { reference: "Song of Solomon 6:1", text: "The title is the same used by them, and by Christ before them, Song of Solomon 1:8; and here repeated, to assure her that they were serious in asking this question, and that it was in great respect to her they put it; and which, to the same sense, in other words, is expressed, whither is thy beloved turned aside?" },
    ],
    [
      { reference: "Numbers 9:1", text: "While the people of Israel were encamped there, before they took their journey from thence: in the first month of the second year, after they were come out of the land of Egypt: the following order was given some time in the first month of the second year of Israel's departure out of Egypt." },
      { reference: "Song of Solomon 7:1", text: "It is no unusual thing to describe the comeliness of women by their feet, and the ornaments of them; so Hebe is described by Homer as having beautiful feet, and Juno by her golden shoes: particular care was taken of, and provision made for, the shoes of queens and princesses in the eastern countries." },
    ],
    [
      { reference: "Numbers 10:1", text: "When the following directions concerning the trumpets were given is not certain; it may he at the time when the order of the camps of Israel was fixed, and is here recorded before the journeying of them, which was one use they were to be put unto, Numbers 10:2; saying; as follows." },
      { reference: "Song of Solomon 8:1", text: "Or, \"who will give thee as a brother to me?\" an usual form of wishing, Deuteronomy 5:29 Psalms 14:7. The church here not only requests that Christ would be like a brother to her, but appear to be really one, and to act the part of one towards her; with whom she might as freely converse as brother and sister may." },
    ],
    [
      { reference: "Numbers 11:1", text: "Or \"were as complainers\"; not merely like to such, but were truly and really complainers, the k, \"caph\", here being not a note of similitude, but of truth and reality, as in Hosea 5:10. This Hebraism is frequent in the New Testament, Matthew 14:5. What they complained of is not said, it being that for which there was no foundation." },
      { reference: "Isaiah 1:1", text: "This is either the particular title of the prophecy contained in this single chapter, as Jarchi and Abarbinel think; seeing the second chapter Isaiah 2:1 begins with another title, \"the word that Isaiah saw\", etc. or rather it is the common title of the whole book." },
    ],
    [
      { reference: "Numbers 12:1", text: "Miriam is first mentioned, because she was first in the transgression, and so was only punished; Aaron was drawn into the sin by her, and he acknowledged his fault, and was forgiven." },
      { reference: "Isaiah 2:1", text: "That is, the vision which he saw, for a new one here begins, though agreeable to what goes before; or the prophecy of future things, which he had given to him in a visionary way." },
    ],
    [
      { reference: "Numbers 14:1", text: "This is not to be understood of every individual in the congregation of Israel, but of the princes, heads, and elders of the people that were with Moses and Aaron when the report of the spies was made." },
      { reference: "Isaiah 3:1", text: "These titles of Jehovah, expressive of power and authority, are used to show that he is able to execute what he threatens to do; and the word \"behold\" is prefixed, to excite attention to what is about to be said: doth take away from Jerusalem, and from Judea." },
    ],
    [
      { reference: "Numbers 15:1", text: "After the murmurings of the Israelites by reason of the spies, Numbers 14:2; and their being threatened with a consumption of them in the wilderness on that account, Numbers 14:12; and their defeat at Hormah, Numbers 14:45: and lest their posterity should be discouraged, and despair of ever enjoying the good land: saying; as follows." },
      { reference: "Isaiah 5:1", text: "These are the words of the Prophet Isaiah, being about to represent the state and condition of the people of Israel by way of parable, which he calls a song, and which he determines to sing to his beloved, and calls upon himself to do it." },
    ],
    [
      { reference: "Numbers 16:1", text: "A great grandson of Levi's, and own cousin to Moses and Aaron, being brothers children; for Amram the father of Moses and Aaron, and Izhar the father of Korah, were own brothers, both of them the sons of Kohath, and Amram the eldest, and Izhar the next, Exodus 6:16." },
      { reference: "Isaiah 6:1", text: "Which was the fifty second year of his reign, and in the year 3246 from the creation of the world; and, according to Jerom, was the year in which Romulus, the founder of the Roman empire, was born: some understand this not of his proper death, but of his being stricken with leprosy, upon his attempt to burn incense in the temple." },
    ],
    [
      { reference: "Numbers 17:1", text: "After the plague ceased, for the further confirmation of the priesthood in Aaron's family, another method is directed to by the Lord: saying: as follows." },
      { reference: "Isaiah 7:1", text: "Here begins a new prophecy under the reign of another king; who, though a wicked king, had religious ancestors; and who are mentioned, not, as the Jewish writers generally say, because it was owing to their worthiness that the enemies of Ahaz could not prevail against him; but because it was under these kings the prophet had prophesied." },
    ],
    [
      { reference: "Numbers 19:1", text: "This chapter contains a law for making a water for purification for sin, the ingredients of which are the ashes of a red heifer burnt, about which many things are observed, Numbers 19:1; the use of the water made of them, to purify such as were unclean by the touch of a dead body, Numbers 19:11." },
      { reference: "Isaiah 8:1", text: "This is another prophecy, confirming the same thing that was promised in the preceding chapter Isaiah 7:1; namely, safety to the Jews from the two kings of Syria and Israel, which combined against them: take thee a great roll; or volume, a writing book, a roll of parchment, in which form the ancients used to write, Psalms 40:7." },
    ],
    [
      { reference: "Numbers 20:1", text: "Not immediately after the transaction of the above things, recorded in the preceding chapters; as the sending of the spies into the land of Canaan, and their report of it; the business of Korah, and the giving of several laws respecting the priesthood, and the purification of the people; but thirty eight years after." },
      { reference: "Isaiah 9:8", text: "The prophet, having comforted Judah with the promise of the Messiah, returns to denounce the judgments of God upon the ten tribes, under the names of Jacob and Israel, which signify the same; for the \"word\" here is not the word of promise, the comfortable word concerning the Messiah before mentioned." },
    ],
    [
      { reference: "Numbers 21:1", text: "Arad seems rather to be the name of a place, city, or country, of which the Canaanite was king, than the name of a man, since we read of the king of Arad, Joshua 12:14 see also Judges 1:16 and so the Targums of Onkelos and Jerusalem here render it, the king of Arad." },
      { reference: "Isaiah 10:5", text: "Either as calling him to come against the land of Israel to spoil it, so Kimchi; or as grieving that he was obliged to make use of him in such a manner against his people; or as threatening him with ruin. So the Targum, Septuagint, and all the Oriental versions render it, \"woe to the Assyrian\"." },
    ],
    [
      { reference: "Numbers 22:1", text: "From the country of Bashan, where we read of them last, after they had conquered Og the king of it, and also Sihon king of the Amorites, and settled some of their tribes in both kingdoms; the particular place from whence they came hither, according to the account of their journeys, were the mountains of Abarim, Numbers 33:48." },
      { reference: "Isaiah 11:1", text: "By which is meant, not Hezekiah, as R. Moses the priest, and others, since he was now born, and must be at least ten or twelve years of age; but the Messiah, as both the text and context show, and as is owned by many Jewish writers, ancient and modern." },
    ],
    [
      { reference: "Numbers 23:1", text: "When upon one of the high places of Baal, and after having taken a view of the people of Israel as they lay encamped: build me here seven altars; this was purely Heathenish; for not only the Israelites after the law of Moses had but one altar, but the patriarchs before that never built but one altar at a time." },
      { reference: "Isaiah 13:1", text: "That is, a prophecy concerning Babylon, as the word is rendered, Proverbs 31:1. The Septuagint and Arabic versions translate it \"the vision\"; it signifies a taking up a speech against it, and pronouncing a heavy sentence on it, such an one as should sink it into utter destruction." },
    ],
    [
      { reference: "Numbers 24:1", text: "That it was good in his sight, what he approved of, and was well-pleasing to him, and that it was his determined mind that Israel should be blessed, and not cursed, from which there was no turning him, by offering sacrifices to him, and much less by his sorceries and divinations: he went not as at other times." },
      { reference: "Isaiah 14:1", text: "While the Jews were in captivity, the Lord seemed to have no pity for them, or compassion on them, and it looked as if he had rejected them, and wholly cast them off." },
    ],
    [
      { reference: "Numbers 25:1", text: "A place in the plains of Moab, so called from the shittim wood, which grew here in great abundance, so often mentioned in the building of the tabernacle." },
      { reference: "Isaiah 15:1", text: "A heavy, grievous prophecy, concerning the destruction of Moab. The Targum is, \"the burden of the cup of cursing, to give Moab to drink.\" This seems to respect the destruction of it by Nebuchadnezzar, which is prophesied of in Jeremiah 48:1 for that which was to be within three years, Isaiah 16:14 looks like another and distinct prophecy from this." },
    ],
    [
      { reference: "Numbers 26:1", text: "Related in the preceding chapter; how long after is not certain, perhaps before the war with Midian, exhorted to in the latter part of the foregoing chapter, and of which an account is given, Numbers 31:1: that the Lord spake unto Moses; out of the tabernacle, or out of the cloud: and unto Eleazar the son of Aaron the priest." },
      { reference: "Isaiah 16:1", text: "This chapter is a continuation of the prophecy against Moab; in which the prophet gives good advice, but in case of a haughty neglect of it, which he foresaw, threatens with ruin, and fixes a time for it." },
    ],
    [
      { reference: "Numbers 27:1", text: "Who are mentioned among the families of Manasseh, under that of the Hepherites, Numbers 26:33, their father being dead, and they having no brethren, when they heard the land was to be divided among those that were numbered, and who were only males of twenty years old and upwards, were concerned." },
      { reference: "Isaiah 17:1", text: "A heavy and grievous prophecy, concerning the destruction of it; the Arabic version is, \"the prophecy of Isaiah concerning Damascus;\" and the Targum is, \"the burden of the cup of cursing to give Damascus to drink.\" Behold, Damascus is taken away from being a city; a kingdom, as the Targum." },
    ],
    [
      { reference: "Numbers 28:1", text: "The number of the children of Israel being taken, and orders given to divide the land unto them, according to their numbers; it was thought proper by the Lord to renew, or to put in mind of, the laws concerning sacrifices which had been made, and which they were to observe when they came into the land of Canaan." },
      { reference: "Isaiah 19:1", text: "Or a prophecy concerning Egypt, as the Arabic version; a very grievous one, declaring many calamities that should come upon them. The Targum is, \"the burden of the cup of cursing, to make the Egyptians drink.\" The people of the Jews reposed great confidence in the Egyptians their allies." },
    ],
    [
      { reference: "Numbers 29:1", text: "The month Tisri, as the Targum of Jonathan, which answers to part of our September and October; a month famous for days to be religiously observed, having more of them in it than any other month in the year: on the first day of the month, ye shall have a holy convocation; see Leviticus 23:24, ye shall do no servile work." },
      { reference: "Isaiah 21:1", text: "That this is a prophecy of the destruction of Babylon is clear from the express mention both of the Medes and Persians, by whom it should be, and of Babylon itself, and its fall, Isaiah 21:2 which, though prophesied of before, is here repeated, partly for the certainty of it, and partly for the comfort of the people of the Jews." },
    ],
    [
      { reference: "Numbers 30:1", text: "Or the princes of them, who could more easily be convened, and who used to meet on certain occasions, and on whom it lay to see various laws put in execution: concerning the children of Israel; how they ought to conduct and behave in the following case, it being an affair which concerned them all." },
      { reference: "Isaiah 22:1", text: "A prophecy concerning Jerusalem, so called, because it lay in a valley, encompassed about with mountains, and which was the habitation of the prophets or seers, and the seat of vision and prophecy; and perhaps there is an allusion to its name, which signifies the vision of peace, or they shall see peace." },
    ],
    [
      { reference: "Numbers 31:1", text: "After the plague upon Israel for their fornication and idolatry, into which they were drawn by the daughters of Moab and Midian, and after the sum of the people was taken in the plains of Moab, and various laws given or repeated, and a little before the death of Moses: saying; as follows." },
      { reference: "Isaiah 23:1", text: "Or a prophecy concerning the destruction of it. The Targum is, \"the burden of the cup of cursing, to give Tyre to drink.\" This was a famous city in Phoenicia, which exceeded in renown and grandeur all the cities of Syria and Phoenicia, and was much known for its trade and navigation, for which it was well situated by the sea." },
    ],
    [
      { reference: "Numbers 32:1", text: "By which it seems that they had more in proportion than any of the other tribes; by what means it is not easy to say; very probably they were more addicted to the pastoral life, and took more delight in breeding cattle, and were more diligent in taking care of them: however, the reason for this observation presently follows." },
      { reference: "Isaiah 24:1", text: "Some, by the \"earth\", only understand the land of Israel or Judea, and interpret the prophecy of the captivity of the ten tribes by Shalmaneser, as Kimchi, and other Jewish writers; and others, of the destruction of the Jews by Nebuchadnezzar; but some take in along with them the neighbouring nations who suffered by the same princes at the same time." },
    ],
    [
      { reference: "Numbers 33:1", text: "Which are related in this chapter following: which went forth out of the land of Egypt: whither their fathers went and stayed, and were kept in hard bondage, but in due time were delivered from it, and came out from thence: with their armies." },
      { reference: "Isaiah 25:1", text: "This chapter contains a thanksgiving, or a triumphant song, upon the destruction of antichrist, and the antichristian states, for benefits and blessings bestowed upon the church, and for the setting up of the glorious kingdom of Christ in the Jerusalem state." },
    ],
    [
      { reference: "Numbers 34:1", text: "At the same time that he ordered him to direct the children of Israel, when they had passed over Jordan, to drive out the inhabitants of the land of Canaan, and divide their land among them, he proceeded to give the limits and boundaries of the land: saying; as follows." },
      { reference: "Isaiah 26:1", text: "When great things shall be done: for the church and people of God; and when antichrist and all their enemies are destroyed, as mentioned in the preceding chapter Isaiah 25:1; then this song shall be sung expressed in this throughout; which the Targum calls a \"new\" song, an excellent one, as the matter of it shows." },
    ],
    [
      { reference: "Numbers 35:1", text: "After he had described the borders of the land, and given instructions about the division of it among the several tribes, and named the persons that should be concerned in parting and putting it into the possession of the Israelites, he makes a provision for the Levites." },
      { reference: "Isaiah 27:1", text: "Meaning either the sword of the Spirit, the Word of God, quick and powerful, and sharper than a twoedged sword, Ephesians 6:17 or else some sore judgment of God: some understand it of the Medes and Persians, by whom the Lord would destroy the Babylonish monarchy." },
    ],
    [
      { reference: "Numbers 36:1", text: "The princes, as Aben Ezra; so the Septuagint version, which was the tribe of Manasseh, whose grandson Gilead was, as follows: the son of Machir, the son of Manasseh of the families of the sons of Joseph, came near; to the house of judgment, as the Targum of Jonathan, the sanhedrim or court of judicature, consisting of the following persons." },
      { reference: "Isaiah 28:1", text: "Or, \"of the drunkards of Ephraim\": or, \"O crown of pride, O drunkards of Ephraim \"; who are both called upon, and a woe denounced against them. Ephraim is put for the ten tribes, who were drunk either in a literal sense, for to the sin of drunkenness were they addicted, Hosea 7:5 Amos 6:6." },
    ],
    [
      { reference: "Deuteronomy 1:1", text: "Not what are related in the latter part of the preceding book, but what follow in this; and which were spoken by him, not to the whole body of the people gathered together to hear him, which they could not do without a miracle." },
      { reference: "Isaiah 29:1", text: "Many Jewish writers by \"Ariel\" understand the altar of burnt offerings; and so the Targum, \"woe, altar, altar, which was built in the city where David dwelt;\" and so it is called in Ezekiel 43:15 it signifies \"the lion of God\"." },
    ],
    [
      { reference: "Deuteronomy 2:1", text: "From Kadesh, where they had been many days, and so also their backs on the land of Canaan, on the borders of which they had been: and took our journey into the wilderness, by the way of the Red sea, as the Lord spake unto me; Deuteronomy 1:40 and we compassed Mount Seir many days." },
      { reference: "Isaiah 30:1", text: "The Jews, who were, by national adoption, and by outward profession of religion, the \"children\" of God, but were apostates from him, had turned their backs upon him, deviated from his law, and departed from his worship and ordinances." },
    ],
    [
      { reference: "Deuteronomy 3:1", text: "Which seems to have been higher than the kingdom of Sihon: this was a fine country for pasturage, for the breeding of cattle, larger and lesser, and was famous for its oaks: it is the same country which in Josephus and others goes by the name of Batanea: and Og the king of Bashan came out against us." },
      { reference: "Isaiah 31:1", text: "Or, \"O ye that go down\", etc.; what poor foolish creatures are you! And in the end what miserable and wretched ones will ye be!" },
    ],
    [
      { reference: "Deuteronomy 4:1", text: "The laws of God, moral, ceremonial, and judicial, which they are exhorted to attend to and obey, in consideration of the great and good things the Lord had done for them, ever since they came from Horeb, where they were given them." },
      { reference: "Isaiah 32:1", text: "Not Hezekiah, as the Jewish writers; at least only as a type, as some writers interpret it; rather Christ himself, who is \"King\" not only of the whole world, and of the kings of it in general, but in particular is King of saints." },
    ],
  ],
  // June
  [
    [
      { reference: "Deuteronomy 5:1", text: "The heads of the various tribes, and elders of the people, as he had on occasion been used to do; unless it can be thought that at different times he repeated the following laws to separate parties and bodies of them, until they had all heard them." },
      { reference: "Isaiah 33:1", text: "Which some understand of Nebuchadnezzar; others of Sennacherib, which is more probable; it seems best to interpret it of the Romish antichrist. Kimchi thinks that, if it respects the times of Hezekiah, Sennacherib is meant; but if the times of the Messiah, then the king of nations that shall be in those days." },
    ],
    [
      { reference: "Deuteronomy 6:1", text: "Not the ten commandments repeated in the preceding chapter, but all others, whether moral, ceremonial, or judicial, afterwards declared; for what Moses now did was only to give a repetition and fresh declaration of such laws as he had before received, and delivered to the people." },
      { reference: "Isaiah 34:1", text: "Not the people of the Jews, as some, whose utter destruction, after their rejection of the Messiah, is here thought to be prophesied of; and much less are these people called upon to hear the Gospel preached to them, as Cocceius thinks; for not good, but bad news they are called to hearken to, even the account of their utter ruin." },
    ],
    [
      { reference: "Deuteronomy 7:1", text: "The land of Canaan they were just now going into to take possession of; their introduction into which is here, as in many other places, ascribed not to themselves, or their leaders, but to the Lord as their covenant God: and hath cast out many nations before thee; even all that were in it, the seven following." },
      { reference: "Isaiah 35:1", text: "Either for the wild beasts, satyrs, owls, and vultures, that shall inhabit Edom or Rome, and because it shall be an habitation for them: or they shall be glad for them, the Edomites, and for the destruction of them." },
    ],
    [
      { reference: "Deuteronomy 8:1", text: "It is repeated over and over again, to impress it on their minds, and to show the importance and necessity of it, how greatly it was expected from them, and how much it was incumbent on them: that ye may live and multiply, and go in and possess the land which the Lord sware unto your fathers." },
      { reference: "Isaiah 36:1", text: "The following piece of history is inserted from the books of Kings and Chronicles, as an illustration of some preceding prophecies, and as a confirmation of them; see 2 Kings 18:13 that Sennacherib king of Assyria came up against all the defenced cities of Judah; who in the Apocrypha." },
    ],
    [
      { reference: "Deuteronomy 9:1", text: "A pause being made after the delivery of the preceding discourse; or perhaps what follows might be delivered at another time, at some little distance." },
      { reference: "Isaiah 37:1", text: "The report that his ministers made to him of the blasphemies and threatenings of Rabshakeh, the general of the Assyrian army: that he rent his clothes, and covered himself with sackcloth; the one because of the blasphemies he heard; the other cause of the destruction he and his people were threatened with: and went into the house of the Lord." },
    ],
    [
      { reference: "Deuteronomy 10:1", text: "On the fortieth day, mentioned in the preceding chapter, as Aben Ezra, or at the end of forty days, as Jarchi; not of the first forty, for then were given him the first two tables of stone, with the law written on them, which he broke when he came down." },
      { reference: "Isaiah 38:1", text: "This was about the time that Sennacherib invaded Judea, threatened Jerusalem with a siege, and his army was destroyed by an angel from heaven; but, whether it was before or after the destruction of his army, interpreters are not agreed." },
    ],
    [
      { reference: "Deuteronomy 11:1", text: "Because he is so great and glorious in himself, and because he had done such great and good things for them, the Israelites, particularly in the multiplication of them, the last thing mentioned: and keep his charge; whatsoever the Lord had charged them to observe, even what follow: and his statutes and his judgments, and his commandments, alway." },
      { reference: "Isaiah 39:1", text: "The same is called Berodach, 2 Kings 20:12 which, according to Hillerus, is the same with Barmerodach, the son of Merodach; though it is generally took to be a slip of the scribe's there, or a change of letter, as is common in names." },
    ],
    [
      { reference: "Deuteronomy 12:1", text: "Which are recorded in this and the following chapters; here a new discourse begins, and which perhaps was delivered at another time, and respects things that were to be observed: in the land which the Lord God of thy fathers giveth thee to possess it." },
      { reference: "Isaiah 40:1", text: "The Babylonish captivity being predicted in the preceding chapter, for the comfort of God's people a deliverance is promised, expressed in such terms, as in the clearest and strongest manner to set forth the redemption and salvation by Jesus Christ, of which it was typical." },
    ],
    [
      { reference: "Deuteronomy 13:1", text: "A false prophet, a lying prophet, as the Targum of Jonathan; one that pretends to be a true prophet, and to be sent of God, and to come from him with a message from him, a new revelation or doctrine, or in his name, to foretell things to come; the former is chiefly meant." },
      { reference: "Isaiah 41:1", text: "The great controversy in the world after the coming of Christ, which is expressly spoken of in the preceding chapter, was, as Cocceius observes, whether he was a divine Person; this was first objected to by the Jews, and afterwards by many that bore the Christian name; some, in the times of the apostles, especially the Apostle John." },
    ],
    [
      { reference: "Deuteronomy 15:1", text: "Not of servants, for they were not to be dismissed from their service until they had served six years, as is directed to in a following law." },
      { reference: "Isaiah 42:1", text: "The Targum is, \"behold my servant the Messiah;\" and Kimchi on the place says, this is the King Messiah; and so Abarbinel interprets it of him, and other Jewish writers, and which is right; for the prophet speaks not of himself, as Aben Ezra thinks; nor of Cyrus, as Saadiah Gaon; nor of the people of Israel, as Jarchi." },
    ],
    [
      { reference: "Deuteronomy 16:1", text: "Sometimes called Nisan; it answered to part, of our March, and part of April; it was an observable month, to be taken notice of; it was called Abib, from the corn then appearing in ear, and beginning to ripen, and all things being in their verdure; the Septuagint calls it the month of new fruit." },
      { reference: "Isaiah 43:1", text: "This prophecy is not concerning Cyrus, and the redemption of the Jews by him, as some have thought; nor of Sennacherib and his army, and of their deliverance from him, as Kimchi and his father interpret it; but of the Christian church, and the state of it, when Jerusalem should be destroyed, as predicted in the preceding chapter." },
    ],
    [
      { reference: "Deuteronomy 17:1", text: "No sacrifice of any sort, whether burnt offering, sin offering, or peace offering, was to have any blemish in it; typical of the unblemished and immaculate Lamb of God, who, being without sin, offered himself without spot to God, and so could take away the sins of others by the sacrifice of himself; see Leviticus 22:18, or any evilfavouredness." },
      { reference: "Isaiah 44:1", text: "These words are directed to a remnant according to the election of grace among the Jews, about the time when their princes should be profaned, and the body of the people should be given to curse and reproaches; and who are distinguished from them by the title of the Lord's \"servants\"." },
    ],
    [
      { reference: "Deuteronomy 18:1", text: "That is, in the land of Canaan, in the division of it among the tribes: they shall eat the offerings of the Lord made by fire, and his inheritance; the meat offerings, see Leviticus 2:2, and whatsoever of the sin offerings and peace offerings which were the Lord's." },
      { reference: "Isaiah 45:1", text: "Cyrus is called the Lord's anointed, not because he was anointed with material oil, as the kings of Israel and Judah were; but because he was appointed by the Lord to be a king, and was qualified by him for that office." },
    ],
    [
      { reference: "Deuteronomy 19:1", text: "The seven nations of the land of Canaan, whose destruction was of the Lord for their sins, and whose land was a gift of him that had a right to dispose of it to the children of Israel; see Deuteronomy 12:29 and thou succeedest them, and dwellest in their cities, and in their houses." },
      { reference: "Isaiah 46:1", text: "These are names of the idols of Babylon. Bel is by some thought to be the contraction of Baal, the god of the Phoenicians, called by them Beel; so \"Beelsamin\", in the Phoenician language, is Lord of heaven: but rather this is the Belus of the Babylonians, who was a renowned king of them, and after his death deified." },
    ],
    [
      { reference: "Deuteronomy 20:1", text: "There were two sorts of war the Israelites were engaged in, one commanded and another permitted, as Maimonides distinguishes; one was by the order and appointment of God, as against the seven nations of Canaan." },
      { reference: "Isaiah 47:1", text: "The kingdom of Babylon is meant, as the Targum paraphrases it; or the Babylonish monarchy, called a virgin, because it had never been subdued and conquered from the first setting of it up, until it was by Cyrus; so Herodotus says, this was the first time that Babylon was taken; and also because of the beauty and glory of it." },
    ],
    [
      { reference: "Deuteronomy 21:1", text: "After public war with an enemy, Moses proceeds to speak of a private quarrel and fight of one man with another, in which one is slain, as Aben Ezra observes: in the land which the Lord thy God giveth thee to possess it." },
      { reference: "Isaiah 48:1", text: "Who were of the house and family of Jacob, his descendants and posterity; and who were of the house of the God of Jacob, had a name and a place there, at least in profession: which are called by the name of Israel; a name given to Jacob, because of his prevalence with God in prayer." },
    ],
    [
      { reference: "Deuteronomy 22:1", text: "Or \"driven away\"; frightened and starved away from the herd or from the flock by a wolf or dog; and the ox and sheep are put for every other creature a man has, as camels, asses, etc. which last sort is after mentioned." },
      { reference: "Isaiah 49:1", text: "These are not the words of Cyrus, as Lyra mentions; nor of the Prophet Isaiah, as Aben Ezra, Kimchi, and other Jewish writers think; but of Christ, calling upon the inhabitants of the isles to hearken to him." },
    ],
    [
      { reference: "Deuteronomy 23:1", text: "In any of them, not accidentally, but purposely; which are crushed and bruised by the hands of men, with a design to make him unfit for generation, or to make an eunuch of him: or that hath his privy member cut by himself or another, and is a thorough eunuch by the hands of men." },
      { reference: "Isaiah 50:1", text: "Here begins a new discourse or prophecy, and therefore thus prefaced, and is continued in the following chapter: where is the bill of your mother's divorcement, whom I have put away? these words are directed to the Jews, who stood in the same relation to the Jewish church, or synagogue, as children to a mother." },
    ],
    [
      { reference: "Deuteronomy 24:1", text: "That is, when a man has made choice of a woman for his wife, and has obtained her consent, and the consent of her parents; and has not only betrothed her, but taken her home, and consummated the marriage: and it come to pass that she find no favour in his eyes." },
      { reference: "Isaiah 51:1", text: "After having declared the doom of the wicked, and those that trust to their own righteousness, the Lord returns to them that fear him, whom he describes as such that \"follow after righteousness\"; not the righteousness of the law, it is the character of carnal Israel to follow after that; nor is that attainable in the way it is pursued by such." },
    ],
    [
      { reference: "Deuteronomy 25:1", text: "Between two or more: and they come unto judgment; into a court of judicature, bring their cause thither: that the judges may judge them; who were never less than three; the great sanhedrim at Jerusalem consisted of seventy one, the lesser court was of twenty three, and the least of all three only." },
      { reference: "Isaiah 52:1", text: "Aben Ezra says, all interpreters agree that this prophecy is yet to be fulfilled, and so it is: by Zion is meant the church in Gospel times, in the latter day glory, which is called upon to awake out of sleep." },
    ],
    [
      { reference: "Deuteronomy 26:1", text: "The land of Canaan, which they were now on the borders of, and just entering into: which the Lord thy God giveth thee for an inheritance; which is often mentioned, to observe that it was not through their merits, but his gift, that they should enjoy the land; and the rather here to enforce the following law concerning the basket of firstfruits." },
      { reference: "Isaiah 53:1", text: "Not what we hear, but others hear from us; the doctrine of the Gospel, which is a report of the love, grace, and mercy of God in Christ; of Christ himself, his person, offices, obedience, sufferings, and death, and of free and full salvation by him." },
    ],
    [
      { reference: "Deuteronomy 27:1", text: "And Moses, with the elders of Israel, commanded the people, saying,. The seventy elders, at the head of whom was Moses, which made the great sanhedrim, or council of the nation; Moses having recited all the laws of God to the people, these joined with him in an exhortation to them to observe and obey them." },
      { reference: "Isaiah 54:1", text: "The Targum interprets this of Jerusalem, paraphrasing the words thus, \"sing praise, O Jerusalem, which was as a barren woman that bears not;\" and so the apostle applies the words of the text to the Jerusalem above, the mother of us all, the then present Gospel church, Galatians 4:26, which, at the first setting of it up, in the times of Christ." },
    ],
    [
      { reference: "Deuteronomy 28:20", text: "Which is either a general word for all that follows, or rather, since that had been expressed before in various instances, this may denote some particular judgment." },
      { reference: "Isaiah 55:1", text: "These are the words not of the prophet, but of the Lord, as what follows throughout the chapter shows; and are directed to the Gentiles, as Aben Ezra thinks: and indeed their conversion is manifestly spoken of in it." },
    ],
    [
      { reference: "Deuteronomy 29:1", text: "Not what go before, but follow after, in the next chapters, to the end of the book; in which are various promises of grace, and promises of good things, both with respect to Jews and Gentiles, intermixed with other things: which the Lord commanded Moses to make with the children of Israel in the land of Moab." },
      { reference: "Isaiah 56:1", text: "Observe the word of the Lord, which comes from the God of judgment, is the best informer of the judgment, and the only rule of faith and practice; and which should be kept in the heart, mind, and memory, be held fast, and abode by; and so likewise all the ordinances of the Lord, which are his statutes and judgments." },
    ],
    [
      { reference: "Deuteronomy 30:1", text: "Declared, pronounced, foretold, and prophesied of in the three preceding chapters, especially in Deuteronomy 28:1; the blessing and the curse which I have set before thee; the blessings promised to those that pay a regard to the will of God and obey his voice, and curses threatened to the see Deuteronomy 28:1." },
      { reference: "Isaiah 57:1", text: "Not eternally; he may fear he shall, by reason of sin and temptation; he may say his strength and hope are perished; and his peace and comfort may perish for a time; but he cannot perish everlastingly, because he is one that believes in Christ, and is justified by his righteousness, from whence he is denominated righteous." },
    ],
    [
      { reference: "Deuteronomy 31:1", text: "The following words, even to the whole body of the people summoned together on this occasion. It seems that after Moses had made the covenant with them he was directed to, he dismissed the people to their tents, and went to his own, and now returned, having ordered them to meet him again, very probably at the tabernacle." },
      { reference: "Isaiah 58:1", text: "These words are directed to the prophet; and so the Targum expresses it, \"O prophet, cry with thy throat;\" and so it is in the original, \"cry with the throat\", which is an instrument of speech; and it denotes a loud, strong, vehement cry, when a man exerts his voice, and as it were rends his throat, that he may be heard." },
    ],
    [
      { reference: "Deuteronomy 32:1", text: "Give ear, O ye heavens, and I will speak; and hear, O earth, the words of my mouth. This song is prefaced and introduced in a very grand and pompous manner, calling on the heavens and earth to give attention." },
      { reference: "Isaiah 59:1", text: "It is not for want of power in the Lord, that he has not as yet destroyed the enemies of his people, antichrist, and the antichristian states, and saved them out of their hands, and made them to triumph over them." },
    ],
    [
      { reference: "Deuteronomy 33:1", text: "Namely, what is related in the following verses, this being the general title to the chapter: Moses is called \"the man of God\", being raised up of God, and eminently qualified by him with girls for the work he was called unto, and by whom he was inspired to say what is after expressed." },
      { reference: "Isaiah 60:1", text: "The Targum adds, \"O Jerusalem\"; and so the Septuagint, Vulgate Latin, and Arabic versions; and no doubt but the church of God is here addressed: and by what follows it seems to be the Jewish church, as distinct from the Gentiles, since they are said to come to it, the Jews, now converted, and brought into a church state." },
    ],
    [
      { reference: "Joshua 1:1", text: "Or \"and after\"; the book begins as if something went before, it is connected with; and indeed it seems to be the last chapter of the book of Deuteronomy, which treats of the death of Moses." },
      { reference: "Isaiah 61:1", text: "According to the Targum, these are the words of the prophet concerning himself; and so say Aben Ezra and Kimchi; but the latter elsewhere says they are the words of the Messiah, who should say, \"because the Lord hath anointed me\", etc.; and another of their writers is in a doubt about them." },
    ],
    [
      { reference: "Joshua 2:1", text: "Or \"had sent\"; for this was done before the above order to depart: it is a tradition of the Jews, that they were Caleb and Phinehas; but they were not young men, as in Joshua 6:23; especially the former; nor is it probable that men of such rank and figure should be sent, but rather meaner persons." },
      { reference: "Isaiah 62:1", text: "By Zion and Jerusalem, the church in Gospel times is meant, as it often is in this book, and elsewhere; see Hebrews 12:22, for whose glory, prosperity, and safety, a concern is here expressed. Some take them to be the words of God himself, as the Targum and Kimchi." },
    ],
  ],
  // July
  [
    [
      { reference: "Joshua 3:1", text: "The morning after the spies had returned and made their report; which, as Kimchi rightly observes, was the ninth of Nisan; for on the morrow, which was the tenth, the people passed over Jordan, see Joshua 3:5. Moses, according to the Jewish writers, died on the seventh of Adar or February." },
      { reference: "Isaiah 63:1", text: "These are not the words of the angels at the time of Christ's ascension to heaven; or of the people of Israel; but rather of the prophet, or of the church he represents; by whom this question is put, not concerning Michael the archangel returning from fighting the king of Persia, for what has Edom and Bozrah to do with Persia?" },
    ],
    [
      { reference: "Joshua 4:1", text: "This chapter relates an order, that is men, should take twelve stones out of the midst of Jordan, and carry them to the first place they lodged at as a memorial of their passage over it, Joshua 4:1; and how Joshua set up twelve other stones in the river itself, Joshua 4:9." },
      { reference: "Isaiah 64:1", text: "Before, the church prayed that the Lord would look down from heaven and behold, Isaiah 63:15, now that he would open the heavens, and descend from thence; not by change of place, for he fills heaven and earth with his presence; but by some visible display of his power, in destroying her enemies, and delivering her from them." },
    ],
    [
      { reference: "Joshua 5:1", text: "On the side the Israelites were now on; and this is observed, to distinguish them from the other kings of the Amorites beyond Jordan, on the eastern side, who were already conquered by the Israelites, Sihon and Og, who seem to be a colony that went over from the Amorites in Canaan, and possessed themselves of that part of the land of Moab." },
      { reference: "Isaiah 65:1", text: "That this is a prophecy of the calling and conversion of the Gentiles is not to be doubted, since the Apostle Paul has quoted it, and applied it to that case, Romans 10:20 and is here mentioned as an aggravation of the sin of the Jews, in rejecting Christ, when the Gentiles received him." },
    ],
    [
      { reference: "Joshua 6:1", text: "Or \"it shut up\", or \"was shutting, and was shut up\"; that is, the king and the inhabitants shut it up within; the Targum says with iron doors, and bars of brass, and it was blocked up without by the children of Israel: none went out and none came in." },
      { reference: "Isaiah 66:1", text: "The third heaven, the heaven of heavens, where angels and glorified saints are, and some in bodies, as Enoch and Elijah, and where now Christ is in human nature; this is the seat of the divine Majesty, where he in a most illustrious manner displays his glory." },
    ],
    [
      { reference: "Joshua 7:1", text: "Or concerning it, with respect to it, by taking part of what was devoted to another use, and forbidden theirs: this was done, not by the whole body of the people, only by one of them." },
      { reference: "Jeremiah 1:1", text: "This is the general title of the whole book, and includes all his discourses, sermons, and prophecies; and designs not his own words, but the words of the Lord, which were put into his mouth, and he delivered under divine inspiration. The Septuagint version renders it, \"the word of God\": and the Arabic version, \"the word of the Lord\"." },
    ],
    [
      { reference: "Joshua 8:1", text: "Immediately after the execution of Achan, the fierceness of his anger being turned away: fear not, neither be thou dismayed; on account of the defeat of his troops he had sent to take Ai: take all the people of war with thee." },
      { reference: "Jeremiah 2:1", text: "Here begins the book, and Jeremiah's first sermon; and the following contains the message he was sent with, to which the preceding chapter is only a preface or introduction. The Targum calls it, \"the word of the prophecy from before the Lord.\"." },
    ],
    [
      { reference: "Joshua 9:1", text: "On the side Israel now were, and was that in which the land of Canaan lay, and was now governed by many kings, and all that were now remaining, even all but the kings of Jericho and Ai, who were slain: both those in the hills, and in the valleys." },
      { reference: "Jeremiah 3:1", text: "Or, \"saying\"; wherefore some connect those words with the last verse of the preceding chapter, as if they were a continuation of what the Lord had been there saying, that he would reject their confidences; so Kimchi." },
    ],
    [
      { reference: "Joshua 10:1", text: "So called, perhaps by anticipation, Jerusalem, since it seems to have had this name given it by the Israelites, when they had got possession of it: and Jerusalem signifies \"the possession of Salem\", and in memory of this its ancient name, the Jews say, they do not put \"jod\" in Jerusalem between \"lamed\" and \"mem\"." },
      { reference: "Jeremiah 4:1", text: "To which they had been encouraged, and as they had promised they would, and said they did, Jeremiah 3:14: return unto me; with thy whole heart, and not feignedly and hypocritically, as Judah did, Jeremiah 3:10." },
    ],
    [
      { reference: "Joshua 11:1", text: "The taking of Jericho and Ai, the defeat of the five kings, and the conquest of the southern part of the land of Canaan; he was alarmed by them, and sent to all the northern kings to join with him against Israel." },
      { reference: "Jeremiah 5:1", text: "These are the words of the Lord, not to the prophet only, but to any other, who thought fit to look into the reasons of the Lord's dealing in a way of judgment with the people of the Jews." },
    ],
    [
      { reference: "Joshua 12:1", text: "In the days of Moses, as Jarchi remarks, and as it clearly appears from what follows: and possessed, their land on the other side Jordan toward the rising of the sun; on the east of the land of Canaan: from the river Arnon unto the mount Hermon, and all the plain on the east." },
      { reference: "Jeremiah 6:1", text: "The tribe of Benjamin was with the tribe of Judah, and continued with that in the pure worship of God when the ten tribes revolted; and in the land of Israel, when they were carried captive; and besides, Jerusalem, at least part of it, was in the tribe of Benjamin, and particularly Anathoth, which was Jeremiah's native place, was in that tribe." },
    ],
    [
      { reference: "Joshua 14:1", text: "Of which an exact account is given in the following chapters, particularly in the Joshua 15:1; which Eleazar the priest, and Joshua the son of Nun, and the heads of the fathers of the tribes of the children of Israel, distributed for an inheritance unto them." },
      { reference: "Jeremiah 7:1", text: "The Word of prophecy, as the Targum: from the Lord, saying; this begins a new prophecy. This verse, and the beginning of the next, are wanting in the Septuagint version." },
    ],
    [
      { reference: "Joshua 16:1", text: "Or, \"went out\"; of the pot or urn, this being the next lot that was drawn to that of Judah, the government being Judah's, and the birthright Joseph's, 1 Chronicles 5:2; and by his children are here meant the tribe of Ephraim, and the tribe of Manasseh." },
      { reference: "Jeremiah 8:1", text: "That is, either the Chaldeans or the Romans would do this; for this refers to the destruction of Jerusalem, either by the former or the latter; and it is certain that Jerusalem was ploughed up by the Romans, whereby the prophecy in Micah 3:12 was accomplished." },
    ],
    [
      { reference: "Joshua 18:1", text: "The whole body of the people, men, women, and children, as well as the camp, Joshua 18:9; at least all that had not received their inheritances in the land. Hither they came from Gilgal, where the camp and tabernacle had been ever since their passage over Jordan." },
      { reference: "Jeremiah 9:1", text: "Or, \"who will give to my head water, and to mine eyes a fountain of tears?\" as the Septuagint, Vulgate Latin, and Arabic versions. The prophet wishes that his head was turned and dissolved into water, and that tears might flow from his eyes as water issues out from a fountain." },
    ],
    [
      { reference: "Joshua 20:1", text: "Out of the tabernacle, at the door of which he with the high priest and princes were; the Lord had spoken to him before concerning dividing the land among the tribes, Joshua 13:1; and this being done he speaks to him again: saying: as follows." },
      { reference: "Jeremiah 10:1", text: "Or, \"upon you\"; or, \"concerning you\"; it may design the judgment of God decreed and pronounced upon them; or the prophecy of it to them, in which they were nearly concerned; or the word of God in general, sent unto them by his prophets, which they were backward of hearing; and seems to refer particularly to what follows." },
    ],
    [
      { reference: "Joshua 22:1", text: "The promise of God to Israel being fulfilled, the land of Canaan being for the most part subdued, the war at an end, and rest had on all sides from their enemies, and the land divided among the nine tribes and an half, and they settled in the quiet possession of their lots." },
      { reference: "Jeremiah 11:1", text: "Here seems to begin a new prophecy; but when it was, and under what reign, and what time between this and the former, is not known; however, it was from the Lord, and so to be regarded." },
    ],
    [
      { reference: "Joshua 23:1", text: "Joshua being old, convenes the states of Israel a little before his death, Joshua 23:1; and in his address to them observes what God had done for them, and would do, Joshua 23:3." },
      { reference: "Jeremiah 12:1", text: "The six first verses of this chapter properly belong to the preceding, being of the same argument, and in strict connection with the latter part of it." },
    ],
    [
      { reference: "Joshua 24:1", text: "The nine tribes and a half; not all the individuals of them, but the chief among them, their representatives, as afterwards explained, whom he gathered together a second time, being willing, as long as he was among them, to improve his time for their spiritual as well as civil good." },
      { reference: "Jeremiah 13:1", text: "In a vision, and by the spirit of prophecy: when this was said is not certain, very likely in the reign of Jehoiakim; the prophet gives an account of what had been done, the present tense is put for the past. Go and get thee a linen girdle; or, \"a girdle of linens\"." },
    ],
    [
      { reference: "Judges 1:1", text: "With the account of which the preceding book is concluded, and therefore this very properly follows after that; though Epiphanius places the book of Job between them: it came to pass that the children of Israel asked the Lord; that is, the heads of them who gathered together at Shiloh, where the tabernacle was." },
      { reference: "Jeremiah 14:1", text: "Or, \"concerning the words of straints\"; that is, concerning the businesses of a drought, as the Targum; concerning the Lord's restraining rain from the earth, and forbidding the heavens dropping it down; the consequence of which is a drought, or dryness of the earth; and the effect of that a famine; when this was it is not anywhere said." },
    ],
    [
      { reference: "Judges 2:1", text: "The Targum calls him a prophet; and the Jewish commentators in general interpret it of Phinehas; and that a man is meant is given into by others, because he is said to come from a certain place in Canaan, and not from heaven, and spoke in a public congregation, and is not said to disappear." },
      { reference: "Jeremiah 15:1", text: "In answer to his expostulations and entreaties, Jeremiah 14:19, though Moses and Samuel stood before me; to pray before me, as the Targum; to make intercession for the people. Standing is a prayer gesture. The Jews say there is no standing but prayer, or that is meant when it is mentioned." },
    ],
    [
      { reference: "Judges 3:1", text: "Which are later mentioned, Judges 3:3; even as many of Israel as had not known all the wars of Canaan; those that Joshua, and the people of Israel under him, had with the Canaanites, when they first entered the land and subdued it." },
      { reference: "Jeremiah 16:1", text: "The Targum is, the word of prophecy from the Lord: whether this is a new prophecy, or the former continued, is not certain; the latter seems probable. This introduction is omitted in the Septuagint and Arabic versions." },
    ],
    [
      { reference: "Judges 4:1", text: "Which was the fruit and effect of the long rest and peace they enjoyed; and which is often the case of a people favoured with peace, plenty, and prosperity, who are apt to abuse their mercies, and forget God, the author and giver of them." },
      { reference: "Jeremiah 17:1", text: "Or an iron tool, such as engravers use in working on hard matter: and with the point of a diamond; such as glaziers use in cutting their glass; though this is not the word used for a diamond in Exodus 28:18, this word is elsewhere translated an adamant, Ezekiel 3:9." },
    ],
    [
      { reference: "Judges 5:1", text: "Deborah is first mentioned, because she was, as Kimchi says, the root or foundation of the work, the chief person in it, both in the direction of the war, and in the composition of this song; and indeed, as Ben Gersom observes, she alone composed it, see Judges 5:7; and the verb is singular: \"then sang Deborah\"." },
      { reference: "Jeremiah 18:1", text: "The word of prophecy, as the Targum: this is a distinct prophecy from the former, though it may be connected with it; it referring to the destruction threatened in the latter part of the preceding chapter." },
    ],
    [
      { reference: "Judges 6:1", text: "After the death of Deborah and Barak, during whose life they kept to the pure worship of God, and who, perhaps, lived pretty near the close of the forty years' rest, or of the twenty years from their victory over Jabin." },
      { reference: "Jeremiah 19:1", text: "From the potter's house, where he had lately been; and where he had been shown, in an emblematic way, what God would do in a short time with the Jews; and which is here further illustrated by this emblem: or, \"go and get\", or \"buy, a bottle of the potter, an earthen one\"; so Kimchi." },
    ],
    [
      { reference: "Judges 7:1", text: "That being the name his father had lately given him, Judges 6:32 and all the people that were with him, rose up early; encouraged by the signs and miracles wrought, by which he was assured of success." },
      { reference: "Jeremiah 20:1", text: "Not the immediate son of Immer, but one that descended from him after many generations; for Immer was a priest in David's time, to whom the sixteenth course of the priests fell by lot, 1 Chronicles 24:14; who was also chief governor in the house of the Lord; the temple; not the high priest, since he was of the course of Immer." },
    ],
    [
      { reference: "Judges 8:1", text: "To Gideon, when they brought him the heads of Oreb and Zeeb; taking this to be a proper opportunity to expostulate and chide with him, when they had done so much service: why hast thou served us thus; neglected them, overlooked them, which they took as a reproach to them, and as if he had bore them ill will." },
      { reference: "Jeremiah 21:1", text: "This prophecy stands out of its proper place, being made in the times of Zedekiah, and when Jerusalem was besieged by the king of Babylon; whereas, after this, there are prophecies which were delivered in the times of Jehoiakim and Jeconiah, who both reigned before Zedekiah; see Jeremiah 22:11, etc. when King Zedekiah sent unto him Pashur the son of Melchiah." },
    ],
    [
      { reference: "Judges 9:1", text: "It seems that though the mother of Abimelech lived at Shechem, he was taken and brought up in his father's house at Ophrah, where he was when he died; and from hence he came to Shechem, to pay a visit to his uncles there; whether his mother was now living, is not certain: and communed with them." },
      { reference: "Jeremiah 22:1", text: "To the palace of Jehoiakim, who was now the reigning king; the prophet is bid to go down to it, because, as Kimchi thinks, he was now upon the mountain of the house, or in the temple, from whence to the king's house there was a descent: and speak there this word; of prophecy, relating to the several kings hereafter mentioned." },
    ],
    [
      { reference: "Judges 10:1", text: "To save, deliver, and protect Israel; which does not necessarily imply that Abimelech did; for he was no judge of God's raising up, or the people's choosing, but usurped a kingly power over them." },
      { reference: "Jeremiah 23:1", text: "Or, \"O ye shepherds\" or \"governors\", as the Targum; the civil rulers and magistrates, kings and princes of the land of Israel; since ecclesiastical rulers, the priests and prophets, are mentioned as distinct from them in Jeremiah 23:9; whose business it was to rule and guide, protect and defend, the people." },
    ],
    [
      { reference: "Judges 11:1", text: "Jephthah had his name of Gileadite either from his father, whose name was Gilead, or from the city and country in which he was born, which is most likely, and so was of the same country with the preceding judge." },
      { reference: "Jeremiah 24:1", text: "A vision, or in a vision, what follows; for by this it appears that what was seen was not real, but what was exhibited in a visionary way by the Lord, and represented to the mind of the prophet: and, behold, two baskets of figs were set before the temple of the Lord; or \"pots\", as Jarchi." },
    ],
    [
      { reference: "Judges 12:1", text: "Or \"cried\"; got together by a cry or proclamation made: in the Hebrew text it is, \"a man of Ephraim\"; not a single man, but a body of men, who met together and joined as one man. It is highly probable that there were no less than 50,000 of them; for 42,000 of them were slain, Judges 12:6 and went northward." },
      { reference: "Jeremiah 25:1", text: "Not only in the city of Jerusalem, but in the whole land of Judea. This prophecy concerns them all; their repentance and reformation, to which they are exhorted; or their invasion, desolation, and captivity, with which they are threatened. Before the prophet was sent to the king of Judah only, Jeremiah 22:1; now to all the people." },
    ],
    [
      { reference: "Judges 13:1", text: "Committed idolatry, which was the evil they were prone unto, and were frequently guilty of: and the Lord delivered them into the hands of the Philistines forty years: which according to Josephus are to be reckoned from the death of the last judge, and the time of Samson's birth." },
      { reference: "Jeremiah 26:1", text: "So that the prophecy of this chapter, and the facts and events connected with it, were before the prophecy of the preceding chapter, though here related; that being in the fourth year, this in the beginning of Jehoiakim's reign. Josiah was lately dead; Jehoahaz his son reigned but three months, and then was deposed by Pharaohnecho king of Egypt." },
    ],
    [
      { reference: "Judges 14:1", text: "A city which by lot fell to the tribe of Judah, but was afterwards given to the tribe of Dan, and now in the hands of the Philistines, Joshua 15:57." },
      { reference: "Jeremiah 27:1", text: "This is the same date with the prophecy of the preceding chapter and some think that this verse should conclude that, as belonging to it; and by which they would reconcile a difficulty that arises here." },
    ],
  ],
  // August
  [
    [
      { reference: "Judges 15:1", text: "Or \"after days\", a year after, the same phrase as in Judges 14:8 in the time of wheat harvest; which began at Pentecost, as barley harvest did at the passover; this circumstance is mentioned for the sake of the following piece of history: that Samson visited his wife with a kid." },
      { reference: "Jeremiah 28:1", text: "That the prophet was bid to make yokes and bonds, and send them to the neighbouring kings, whose ambassadors were in Zedekiah's court; and when he spoke the things related in the preceding chapter to Zedekiah, the priests, and people: in the beginning the reign of Zedekiah king of Judah; perhaps in the first year of his reign." },
    ],
    [
      { reference: "Judges 16:1", text: "One of the five principalities of the Philistines, which was ten miles from Ashkelon, as Sandys says; who also describes it as standing upon an hill environed with valleys, and these again well nigh enclosed with hills, most of them planted with all sorts of delicate fruits." },
      { reference: "Jeremiah 29:1", text: "The argument and tenor, the sum and substance, of an epistle, which the prophet Jeremiah, being at Jerusalem, wrote, under the inspiration of God, to his countrymen abroad, afterwards described; so the prophets under the Old Testament instructed the people, sometimes by their sermons and discourses delivered by word of mouth to them, and sometimes by letters and epistles." },
    ],
    [
      { reference: "Judges 17:1", text: "This and the four following chapters contain an history of facts, which were done not after the death of Samson, as some have thought, and as they may seem at first sight, by the order in which they are laid." },
      { reference: "Jeremiah 30:1", text: "The word of prophecy, us the Targum. Some make this to be the \"thirteenth\" sermon of the prophet's; it is a consolatory one, as Kimchi observes: saying; as follows." },
    ],
    [
      { reference: "Judges 18:1", text: "No supreme magistrate, no judge, for it was before the time of the judges, after the death of Joshua and before Othniel the first judge." },
      { reference: "Jeremiah 32:1", text: "The word of prophecy, as the Targum, concerning Jeremiah's buying the field of his uncle's son, Jeremiah 32:6; and concerning the delivery of the city of Jerusalem into the hands of the Chaldeans, Jeremiah 32:26; and the return of the captivity, Jeremiah 32:36; in the tenth year of Zedekiah king of Judah, which was the eighteenth year of Nebuchadrezzar." },
    ],
    [
      { reference: "Judges 19:1", text: "The same is observed in Judges 17:6 and refers to the same times, the times before the judges, between them and the death of Joshua, during which time there was no supreme magistrate or ruler in Israel, which is meant; and this is observed, as before, to account for wickedness being committed with impunity, such as adultery, sodomy, murder, etc. afterwards related." },
      { reference: "Jeremiah 33:1", text: "Not that this was precisely the second time that the word of the Lord came to the prophet, for it had come to him many more times than those; but this was the second time on the same occasion and subject." },
    ],
    [
      { reference: "Judges 20:1", text: "Of their tribes, cities, habitations, not every individual of them, but some of the chief of them, with a select company with them: and the congregation was gathered together as one man; with as much unanimity and ease met together in one place, at the same time, as if only one man had been pitched upon and deputed for that purpose." },
      { reference: "Jeremiah 34:1", text: "This prophecy came to Jeremiah, and was delivered by him, when he was at liberty, and before his imprisonment, and was the occasion of it, as appears from Jeremiah 32:2; compared with Jeremiah 34:2; the prophecies not standing in the proper order in which they were given out." },
    ],
    [
      { reference: "Judges 21:1", text: "Where they were there convened, before the war began; after they had heard the account the Levite gave of the affair, which brought them thither; and after they had sent messengers to Benjamin to deliver up the men of Gibeah, that had committed the wickedness." },
      { reference: "Jeremiah 35:1", text: "Not as following the former prophecies; for they must be delivered seventeen years after this. The prophecies of Jeremiah are not put together in their proper time in which they were delivered. The preceding prophecies were delivered in the \"tenth\" and \"eleventh\" years of Zedekiah's reign: but this in the days of Jehoiakim the son of Josiah king of Judah." },
    ],
    [
      { reference: "Ruth 1:1", text: "So that it appears that this history is of time and things after the affair of Micah, and of the concubine of the Levite, and of the war between Israel and Benjamin; for in those times there was no king nor judge in Israel." },
      { reference: "Jeremiah 36:1", text: "Eighteen years before the destruction of Jerusalem: that this word came unto Jeremiah from the Lord; the following order to write in a roll all his prophecies he had hitherto delivered: saying; as follows." },
    ],
    [
      { reference: "Ruth 2:1", text: "That was her kinsman by her husband's side, who now lived at Bethlehem; and yet it does not appear that Naomi made any application to him for assistance in her circumstances, though well known to her, as the word used signifies." },
      { reference: "Jeremiah 37:1", text: "The brother of Jehoiakim, whose untimely death, and want of burial, are prophesied of in the preceding chapter. The name of Zedekiah was Mattaniah before he was king; his name was changed by the king of Babylon, who made him king, 2 Kings 24:17; instead of Coniah the son of Jehoiakim." },
    ],
    [
      { reference: "Ruth 3:1", text: "After the harvests were over, and so gleaning likewise; when Naomi and Ruth were together alone in their apartment, the mother addressed the daughter after this manner: my daughter, shall I not seek for thee, that it may be well with thee?" },
      { reference: "Jeremiah 38:1", text: "Of these two persons we nowhere else read. Some think that Pashur, whose son Gedaliah was, is the same as is mentioned Jeremiah 20:1; which is not likely, since he was a priest, and this son a prince: and Jucal the son of Shelemiah, and Pashur the son of Malchiah." },
    ],
    [
      { reference: "1 Samuel 1:1", text: "Ramathaim is a word of the dual number, and signifies two Ramahs; the city consisted of two parts, being built perhaps on two hills, and were called Zophim; because, as the Rabbins say, they looked one to another; or rather, because situated on eminences, there were watchtowers in them, where watchmen were placed." },
      { reference: "Jeremiah 39:1", text: "The month Tebet, which answers to part of our December, and part of January; so that it was in the winter season the siege of Jerusalem began: came Nebuchadrezzar king of Babylon and all his army against Jerusalem, and they besieged it." },
    ],
    [
      { reference: "1 Samuel 2:1", text: "She had prayed before, but that was mental, this vocal; she had prayed and was answered, and had what she prayed for, and now she gives thanks for it; and thanksgiving is one kind of prayer, or a part of it; see 1 Timothy 2:1, wherefore though what follows is a song, it was expressed in prayer." },
      { reference: "Jeremiah 40:1", text: "The word of prophecy, as the Targum; but there being no prophecy in this and the following chapter, only a narration of facts, this is generally referred to what came ten days after, and which begins Jeremiah 42:7; so Jarchi and Kimchi; all between being included in a parenthesis, or a relation of facts preparatory, to lead on to it." },
    ],
    [
      { reference: "1 Samuel 3:1", text: "Under his direction and instruction; the Targum is, in the life of Eli, and in such parts of service, relating to the tabernacle of the Lord, as he was capable of, such as opening and shutting the doors of it, lighting the lamps, singing the praises of God, etc. according to Josephus, and others, he was now about twelve years of age." },
      { reference: "Jeremiah 41:1", text: "The month Tisri, which answers to part of our September, and part of October; according to the Jewish chronicle, it was on the third day of this month, fifty two days after the destruction of the temple, that Gedaliah was slain." },
    ],
    [
      { reference: "1 Samuel 4:1", text: "Or was \"known\", as the Targum, the word of prophecy by him, which related to what befell Eli and his family; this was spread throughout the land, and everyone almost had knowledge of it, and which began to be fulfilled in the war between Israel and the Philistines, later related." },
      { reference: "Jeremiah 42:1", text: "Having taken up their residence at the habitation of Chimham, in their way to Egypt, where they were desirous of going, and being afraid of the Chaldeans, as they pretended: and Johanan the son of Kareah; or, \"even Johanan\"; especially and particularly he, the principal captain and chief spokesman in this affair: and Jezaniah the son of Hoshaiah." },
    ],
    [
      { reference: "1 Samuel 5:1", text: "Which fell into their hands, Israel being beaten, and caused to flee, and the priests that had the care of the ark slain; and when possessed of it, they did not destroy it, nor take out of it what was in it, only took it up: and brought it from Ebenezer unto Ashdod." },
      { reference: "Jeremiah 43:1", text: "The princes and the people, the whole body of them, who had desired the prophet to seek the Lord for them, and whom he called together to relate his answer, and declare his will; see Jeremiah 42:1; they heard him out, and that was as much as they did; for as soon as he had done, they rose up and contradicted him." },
    ],
    [
      { reference: "1 Samuel 7:1", text: "From Bethshemesh, which was near unto them, as Josephus says; they made no difficulty of fetching it, but gladly received it; for if they knew of what happened to the men of Bethshemesh, they knew it was not owing to the presence of the ark among them, but to their irreverent behaviour to it." },
      { reference: "Jeremiah 44:1", text: "Or, \"unto all the Jews\"; the word came to him, that it might be delivered to them; or, \"against all the Jews\"; they having gone into Egypt contrary to the will of God, and committing idolatry; and the word or sermon is full of threatenings and judgments denounced upon them." },
    ],
    [
      { reference: "1 Samuel 9:1", text: "Of the tribe of Benjamin, which had its name from the youngest son of Jacob, and one of this tribe was the first king of Israel: whose name was Kish: whom the apostle calls Cis, Acts 13:21, and Josephus Cises; his name, according to Hillerus, signifies \"ensnared\"; for what reason it was given him is not certain: the son of Abiel." },
      { reference: "Jeremiah 46:1", text: "Or \"nations\"; distinguished from the Jews; not all the nations of the world, but some hereafter mentioned, as the Egyptians, Philistines, Moabites, Ammonites, Edomites, Syrians, Arabians, Persians, and Chaldeans: or \"concerning the nations\"; the above mentioned; though the prophecies delivered out concerning them are all against them, and not in their favour." },
    ],
    [
      { reference: "1 Samuel 10:1", text: "Out of his pocket very probably, which he brought along with him on purpose for the use he made of it: this, as the Jews say, was not the anointing oil that was in the tabernacle, which was at another and distant place, and with which only the kings of the house of David were anointed." },
      { reference: "Jeremiah 47:1", text: "As the former prophecies were against the Egyptians, the friends and allies of the Jews, in whom they trusted; this is against the Philistines, the near neighbours of the Jews, and their implacable enemies: the time of this prophecy was, before Pharaoh smote Gaza; one of the five cities of the Philistines, a very strong and fortified place, as its name signifies." },
    ],
    [
      { reference: "1 Samuel 11:1", text: "This chapter relates the distress the inhabitants of Jabeshgilead were in on account of the Ammonites, 1 Samuel 11:1 upon which they sent messengers to Saul, whose spirit was immediately stirred up to help them, 1 Samuel 11:4, and prepared for it, and came up soon enough for their relief, and slew their enemies, 1 Samuel 11:7." },
      { reference: "Jeremiah 48:1", text: "The prophecy concerning Moab is introduced with these epithets of God, partly to observe that the God of Israel was the only true God, in opposition to the gods of Moab, and other nations; and partly to point out his omnipotence, being able to perform what he here predicts and threatens." },
    ],
    [
      { reference: "1 Samuel 12:1", text: "When assembled at Gilgal, after they had recognized Saul as their king, and he was established in the kingdom, and while in the midst of their mirth and joy: behold, I have hearkened unto your voice in all that ye have said unto me; respecting the affair of a king, to which it must be limited, as appears by what follows." },
      { reference: "Jeremiah 49:1", text: "Or, \"to the Ammonites\"; or, \"against\" them; it will bear to be rendered either way, and all is true; for what is said by the Lord, as follows, is concerning them, their sins, and their punishment, and is directed to them, and is a threatening against them: hath Israel no sons? hath he no heir?" },
    ],
    [
      { reference: "1 Samuel 13:1", text: "This chapter relates how Saul disposed of his army, 1 Samuel 13:1 that Jonathan his son smote a garrison of Philistines, which provoked them to come out with a large army against them, to the great terror of the Israelites, many of whom fled to secret places, and to distant parts, 1 Samuel 13:3, that Saul tarried at Gilgal waiting for Samuel." },
      { reference: "Jeremiah 50:1", text: "Or \"to\", of \"of Babylon\"; the city of Babylon, the metropolis of the Chaldean empire; sometimes it signifies the whole country, here the city only, as appears by what follows: and against the land of the Chaldeans; whither the Jews were carried captive, for whose comfort this prophecy is delivered out." },
    ],
    [
      { reference: "1 Samuel 14:1", text: "At a certain time, a little after the garrison of the Philistines had made the movement, 1 Samuel 13:23 and it is not to be taken strictly for the day time; for it is probable it was in the night that the following proposal was made, and began to be carried into execution." },
      { reference: "Jeremiah 51:1", text: "This is not a new prophecy, but a continuation of the former, and an enlargement of it. The Babylonians being the last and most notorious enemies of the Jews, their destruction is the longer dwelt upon; and as they were against the Lord's people the Lord was against them, and threatens to raise up instruments of his vengeance against them." },
    ],
    [
      { reference: "1 Samuel 15:1", text: "When and where he said to him what follows, it is not easy to determine, perhaps at Gilgal, where they after met again: the Lord sent me to anoint thee to be king over his people, over Israel." },
      { reference: "Jeremiah 52:1", text: "Whose name was Mattaniah; and who was set on the throne by the king of Babylon, in the room of his brother's son Jehoiachin, 2 Kings 24:17; and he reigned eleven years in Jerusalem; so that he was thirty two years of age when he was taken and carried captive into Babylon." },
    ],
    [
      { reference: "1 Samuel 16:1", text: "In a vision or dream, or by an articulate voice: how long wilt thou mourn for Saul? he does not blame him for mourning, but for mourning so long; but how long that was cannot be said; and though his affection for him might cause him to indulge to it, yet it was in vain, seeing the sentence was irreversible." },
      { reference: "Lamentations 1:1", text: "These are the words of Jeremiah; so the Targum introduces them, \"Jeremiah the prophet and high priest said;\" and began thus, \"how\"; not inquiring the reasons of this distress and ruin; but as amazed and astonished at it; and commiserating the sad case of the city of Jerusalem, which a little time ago was exceeding populous; had thousands of inhabitants in it." },
    ],
    [
      { reference: "1 Samuel 17:1", text: "Josephus says this was not long after the things related in the preceding chapter were transacted; and very probably they had heard of the melancholy and distraction of Saul, and thought it a proper opportunity of avenging themselves on Israel for their last slaughter of them, and for that purpose gathered together their dispersed troops." },
      { reference: "Lamentations 2:1", text: "Not their persons for protection, as he did the Israelites at the Red sea, and in the wilderness; nor their sins, which he blots out as a thick cloud; or with such an one as he filled the tabernacle and temple with when dedicated; for this was \"in his anger\", in the day of his anger, against Jerusalem." },
    ],
    [
      { reference: "1 Samuel 18:1", text: "In answer to his questions about his descent and family, and doubtless more things were talked of than are recorded: that the soul of Jonathan was knit with the soul of David: he won his heart, made a conquest of his affections, these went out towards him, and cleaved unto him." },
      { reference: "Lamentations 3:1", text: "Had a much experience of it, especially ever since he had been a prophet; being reproached and ill used by his own people, and suffering with them in their calamities; particularly, as Jarchi observes, his affliction was greater than the other prophets, who indeed prophesied of the destruction of the city and temple, but did not see it." },
    ],
    [
      { reference: "1 Samuel 19:1", text: "Who was heir to his crown; and though he knew he loved David, and was in strict friendship with him, yet he might hope, that as his succession to the kingdom was in danger, as he thought, and that David was his rival in it, his mind would be alienated from him." },
      { reference: "Lamentations 4:1", text: "Or \"covered\"; or hid with rust, dust, or dirt; so that it can scarcely be discerned: how is the most fine gold changed! this may be literally true of the gold of the temple; and so the Targum calls it \"the gold of the house of the sanctuary;\" with which that was overlaid, and many things in it, 1 Kings 6:21." },
    ],
    [
      { reference: "1 Samuel 20:1", text: "While Saul was prophesying, or lay in a trance there: and came; to Gibeah, where Saul dwelt, and had his palace, and kept his court: and said before Jonathan; whom he found there, and for whose sake he thither fled to have his advice, and to use his interest with his father, and be his friend at court: what have I done?" },
      { reference: "Lamentations 5:1", text: "This chapter is called, in some Greek copies, and in the Vulgate Latin, Syriac, and Arabic versions, \"the prayer of Jeremiah\". Cocceius interprets the whole of the state of the Christian church after the last destruction of Jerusalem; and of what happened to the disciples of Christ in the first times of the Gospel." },
    ],
    [
      { reference: "1 Samuel 21:1", text: "The high priest, as Abarbinel rightly calls him; he was the brother of Ahijah, the son of Ahitub, who being dead he succeeded him; though some say he was the same; see 1 Samuel 14:3." },
      { reference: "Ezekiel 1:1", text: "Either from the last jubilee, as R. Joseph Kimchi, Jarchi, and Abendana; or from the time that the book of the law was found by Hilkiah the priest." },
    ],
    [
      { reference: "1 Samuel 23:1", text: "Either the men of Keilah sent to him, being near them, or some well wishers of theirs, and of their country, acquainted him with their case: saying, behold, the Philistines fight against Keilah; had laid siege to it, being a fortified place, 1 Samuel 23:7; it was a city in the tribe of Judah, on the borders of the Philistines; of which." },
      { reference: "Ezekiel 2:1", text: "The glorious Person who sat upon the throne, whose appearance is described in the latter part of the preceding chapter: son of man; as he was to be that spake unto him; and so it may denote relation, affection, and familiarity; or otherwise it is expressive of humiliation; of the frail, mean, and low estate of man, through the fall, Psalms 8:4." },
    ],
    [
      { reference: "1 Samuel 24:1", text: "Having, as it should seem, got the victory over them, and driven them out of his country, and pursued them to their own: that it was told him, saying, behold, David is in the wilderness of Engedi; in the strong holds of it, the high rocks and mountains in it, 1 Samuel 23:29." },
      { reference: "Ezekiel 3:1", text: "The same glorious Person who had been speaking all along in the preceding chapter; and who was seen by the prophet on a sapphire throne, and described in Ezekiel 1:26; the first fifteen verses of this chapter are by Junius and Tremellius made a part of the second: son of man, eat that thou findest." },
    ],
  ],
  // September
  [
    [
      { reference: "1 Samuel 25:1", text: "In the interval, when Saul and David were parted, and before they saw each other again; according to the Jewish chronology, Samuel died four months before Saul; but other Jewish writers say he died seven months before; Abarbinel thinks it was a year or two before." },
      { reference: "Ezekiel 4:1", text: "The Targum renders it, a \"stone\"; but a tile or brick, especially one that is not dried and burned, but green, is more fit to cut in it the figure of a city. Some think that this was ordered because cities are built of brick; or to show the weakness of the city of Jerusalem, how easily it might be demolished." },
    ],
    [
      { reference: "1 Samuel 26:1", text: "Of Benjamin, called sometimes Gibeah of Saul, because it was the place of his birth and residence; hither Saul had returned after his last interview with David." },
      { reference: "Ezekiel 5:1", text: "Or, \"sword\". The word signifies any sharp instrument, by which anything is cut off, or cut asunder; what is here meant is explained by the following: take thee a barber's razor. The Septuagint and Arabic versions read this in conjunction with the former, thus, \"take thee a knife\", or \"sword, sharper than a barber's razor\"." },
    ],
    [
      { reference: "1 Samuel 27:1", text: "Within himself, and to himself; while he was pondering things in his own mind, and considering the circumstances in which he was, and things appearing, very gloomy to him, he falls into a fit of unbelief and thus addresses himself: I shall now one day perish by the hand of Saul." },
      { reference: "Ezekiel 6:1", text: "That is, the word of prophecy from the Lord, as the Targum: this, according to Junius, was delivered out by the prophet on a sabbath day, the twenty first of the fifth month, and in the sixth year of King Jehoiachin's captivity; and so was more than a year after the vision at Chebar, Ezekiel 1:1." },
    ],
    [
      { reference: "1 Samuel 28:1", text: "That David was in the country of the Philistines: that the Philistines gathered their armies together: out of their five principalities or lordships: for warfare to fight with Israel; with whom they were continually at war, and though sometimes there was a cessation of arms, yet never any settled peace." },
      { reference: "Ezekiel 7:1", text: "Or again, as the Arabic version; for this is a distinct prophecy from the former; though of the same kind with it; and was delivered out, either immediately upon the former; or, however, some time between that and the following in the next chapter, which has a date to it. The Targum calls it the word of prophecy from the Lord." },
    ],
    [
      { reference: "1 Samuel 29:1", text: "Not the city in the tribe of Judah of that name, Joshua 15:53; where the Philistines had a camp in the time of Samuel, 1 Samuel 4:1; but rather that in the tribe of Asher, Joshua 19:30." },
      { reference: "Ezekiel 8:1", text: "This was the sixth year of the captivity of Jehoiachin; the sixth month was the month Elul, which answers to part of August, and part of September. The Septuagint and Arabic versions wrongly render it, the fifth month. The fifth day of the month is thought to have been the sabbath day, which seems probable by what follows." },
    ],
    [
      { reference: "1 Samuel 31:1", text: "Being come to Jezreel where Israel pitched, 1 Samuel 29:1; they fell upon them, began the battle: and the men of Israel fled from before the Philistines; at the first onset, as it should seem: and fell down slain in Mount Gilboa; which was near, and whither fleeing they were pursued and slain, at least great numbers of them." },
      { reference: "Ezekiel 9:1", text: "That is, the glory of the Lord God of Israel, whom the prophet saw in the temple, and who directed him from place to place, and showed him all the abominations committed there: this loud voice of the Lord was not so much to excite the attention of the prophet, as to call together the ministers of his vengeance." },
    ],
    [
      { reference: "2 Samuel 1:1", text: "The third day after, as appears from the next verse: when David was returned from the slaughter of the Amalekites; as related in 1 Samuel 30:17; and David had abode two days in Ziklag; which, though fired by the Amalekites, was not utterly consumed, but there was still some convenience for the lodging of David and his men." },
      { reference: "Ezekiel 10:1", text: "After the vision of the destruction of the greater part of the inhabitants of Jerusalem by the six men with slaughter weapons, and of the preservation of a few by the man clothed with linen; another vision is seen by the prophet, in some things like to that he saw, of which there is an account in the first chapter." },
    ],
    [
      { reference: "2 Samuel 2:1", text: "After David had heard of the death of Saul and Jonathan, and made a lamentation over them, perhaps the next day; since David and his men are only said to mourn, and weep, and fast till even, 2 Samuel 1:10; that David inquired of the Lord." },
      { reference: "Ezekiel 11:1", text: "From the inner court of the temple, where the prophet was, according to the last account of him, Ezekiel 8:16; it was the same Spirit that took him by the lock of his head, and lifted him up, as in Ezekiel 8:3; and perhaps in the same manner: and brought me unto the east gate of the Lord's house, which looketh eastward." },
    ],
    [
      { reference: "2 Samuel 3:1", text: "The recent battle, though so much in favour of David, did not, put an end to the war between him and Ishbosheth, which lasted five years longer; for it was when Ishbosheth had reigned two years that that battle was fought, and he reigned five years longer." },
      { reference: "Ezekiel 12:1", text: "The word of prophecy, as the Targum; the vision of the cherubim being over, this, very likely, immediately followed upon the former; though the exact time of the prophecy cannot be fixed, because the date is not given; it must be between the sixth month of the sixth year of Jehoiachin's captivity, Ezekiel 8:1." },
    ],
    [
      { reference: "2 Samuel 4:1", text: "By Saul's son is meant Ishbosheth, to whom tidings were soon brought of the death of Abner his general, and that he died in Hebron, where David his rival reigned, and was there murdered by Joab the general of his army: his hands were feeble: not only in a natural sense, being quite dispirited at hearing such news." },
      { reference: "Ezekiel 13:1", text: "Giving orders to prophesy against the false prophets and prophetesses, which were either in the land of Israel, of whom the prophet had notice; or rather who were among the captives in Babylon, where Ezekiel now." },
    ],
    [
      { reference: "2 Samuel 6:1", text: "Which was done by the advice of his officers, 1 Chronicles 13:1; the word \"again\" refers either to the gathering of them when they made him king in Hebron, as the Jewish writers generally observe; but then they gathered themselves, and not David: or rather to his gathering them to fight the Philistines a little while ago." },
      { reference: "Ezekiel 14:1", text: "The Syriac version adds, \"to consult the Lord\"; by the prophet. These, according to Kimchi, were the elders of the captivity, the heads of the captives that were now in Babylon with Ezekiel: but there are others that think they were some that came from Jerusalem to Babylon on some business or another." },
    ],
    [
      { reference: "2 Samuel 7:1", text: "Which Hiram's servants had built for him, having no occasion to go out to war: and the Lord had given him rest round about from all his enemies; both at home and abroad; though this rest and peace did not last long." },
      { reference: "Ezekiel 15:1", text: "The destruction of Jerusalem had been represented under various types and similes before, as of a siege, and a sharp razor; and here of a fruitless and useless vine, only fit for the fire; which was delivered out by a spirit of prophecy. The Targum calls it the word of prophecy, as usual." },
    ],
    [
      { reference: "2 Samuel 8:1", text: "After David had rest from his enemies for a time, and after the conversation he had had with Nathan about building the house of God, and after the message sent to him from the Lord by that prophet, forbidding him to build, and David's prayer to the Lord upon it, the following events happened." },
      { reference: "Ezekiel 16:1", text: "In this chapter the Jewish nation is represented under the simile of a female infant, whose birth, breeding, marriage, grandeur, and conduct, are described, in order to show the wickedness and ingratitude of, his people; who, on account thereof, are threatened with judgments; though mercy is promised to a remnant that should repent." },
    ],
    [
      { reference: "2 Samuel 10:1", text: "After the wars with the Moabites, Syrians, and Edomites, being friendly with the children of Ammon, David sent an embassy to their king, after related; by which it appears what is said concerning the spoils of the children of Ammon, 2 Samuel 8:12, is by anticipation." },
      { reference: "Ezekiel 17:1", text: "After the prophet had been sent to charge the Jews with breaking the covenant with God, he is sent to rebuke and threaten them for breaking covenant with men, even with the king of Babylon; by whom they were in part carried into captivity, and another part remained in the land, as will be hereafter seen." },
    ],
    [
      { reference: "2 Samuel 11:1", text: "Or at the end of the year, as the Targum, which concluded with the month Adar or February, the spring of the year: at the time when kings go forth to battle; in the month Nisan, as the Targum on 1 Chronicles 20:1." },
      { reference: "Ezekiel 18:1", text: "The word of prophecy from the Lord, as the Targum; and its being mentioned is coming from the Lord is to give it weight and authority. This is a distinct sermon or prophecy from the former, and was sent and delivered out at another time." },
    ],
    [
      { reference: "2 Samuel 12:1", text: "Quickly after the child was born begotten on Bathsheba, and when it was known and became the public talk of people, and the enemies of religion were full of it, and blasphemed on account of it, 2 Samuel 12:14." },
      { reference: "Ezekiel 19:1", text: "These words are directed to the Prophet Ezekiel, to compose a doleful ditty, a mournful song, such as was used at funerals; and by it represent the lamentable state of the nation of the Jews and their governors, in order to affect them with it, with what was past, and present, and yet to come: for the princes of Israel." },
    ],
    [
      { reference: "2 Samuel 13:1", text: "After the sin of David with Bathsheba, his repentance for it, and pardon of it, and the birth of Solomon as a token of reconciliation; yet after all this the divine threatenings must take place; they had begun already in the death of the child begotten in adultery, and others here follow." },
      { reference: "Ezekiel 20:1", text: "Of Zedekiah's reign, and of the captivity of Jeconiah; from whence the dates of Ezekiel's visions and prophecies are taken, Ezekiel 1:2; two years, one month, and five days, after Ezekiel began to prophesy, and eleven months and five days after the preceding prophecy: in the fifth month, the tenth day of the month." },
    ],
    [
      { reference: "2 Samuel 14:1", text: "The general of David's army: perceived that the king's heart was towards Absalom; and longed to have him returned, though he knew not how to bring it about with credit to himself, his crime being so foul, and worthy of death." },
      { reference: "Ezekiel 21:1", text: "Upon the above excuse or complaint about speaking in parables; wherefore the prophet is ordered to speak in plainer language to the people. It is very probable that the prophet delivered the prophecy recorded in the latter part of the preceding chapter in the figurative terms in which he received it." },
    ],
    [
      { reference: "2 Samuel 15:1", text: "After the reconciliation of David and Absalom, and the latter was admitted to court again: that Absalom prepared him chariots and horses; to make himself look grand and respectable among the people; perhaps he got these from his grandfather at Geshur in Syria: and fifty men to run before him; which added to his pomp and magnificence." },
      { reference: "Ezekiel 22:1", text: "In this chapter a catalogue or list of the sins of the Jews is given; a comparison of them to dross is made, and they are dealt with accordingly; and a complaint is lodged against all ranks and orders of men for their sins; on account of which, there being no intercessor for them, they are threatened with captivity and destruction." },
    ],
    [
      { reference: "2 Samuel 16:1", text: "Of the mount of Olives, the ascent of which he is said to go up by, and to come to the top of it, 2 Samuel 15:30; behold, Ziba, the servant of Mephibosheth, met him; of whom see 2 Samuel 9:2; with a couple of asses saddled." },
      { reference: "Ezekiel 23:1", text: "In this chapter the idolatries of Israel and Judah are represented under the metaphor of two harlots, and their lewdness. These harlots are described by their descent; by the place and time in which they committed their whoredoms." },
    ],
    [
      { reference: "2 Samuel 17:1", text: "Either at the same time, or quickly after he had given the foregoing advice: let me now choose out twelve thousand men: out of those that were with Absalom, which shows their number to be large; and twelve thousand are pitched upon with respect to the twelve tribes of Israel, a thousand from every tribe; Josephus has only ten thousand." },
      { reference: "Ezekiel 24:1", text: "Of Jehoiachin's captivity, from which the dates of Ezekiel are, and of Zedekiah's reign, which commenced together: in the tenth month, in the tenth day of the month; the month Tebet, which answers to part of our December, and part of January; so that it was at the latter end of December when this prophecy was given out." },
    ],
    [
      { reference: "2 Samuel 18:1", text: "Which Josephus says were four thousand; but one would think there should be more by what follows: and set captains of thousands and captains of hundreds over them; he divided his army into companies, which consisted some of a thousand and others of a hundred; over each of which he set captains, to lead them on, direct, and command them in battle." },
      { reference: "Ezekiel 25:1", text: "After he had done prophesying to the Jews, he is bid to prophesy against the Gentiles, the nations that lay nearest the Jews: saying; as follows." },
    ],
    [
      { reference: "2 Samuel 19:1", text: "When returned to Mahanaim, or on his way to it; perhaps by the messengers he sent; and this report he had before he saw the king: behold, the king weepeth and mourneth for Absalom; for the death of him, instead of rejoicing at the victory obtained, and the deliverance from his enemies." },
      { reference: "Ezekiel 26:1", text: "Of Jehoiachin's captivity and Zedekiah's reign, the same year that Jerusalem was taken: in the first day of the month; but what month is not mentioned; some have thought the first month, and so it was the first day of the year; others the fourth, the same in which the city of Jerusalem was taken." },
    ],
    [
      { reference: "2 Samuel 20:1", text: "A wicked man, as the Targum, a lawless, yokeless man, that had cast off the yoke of the law, and was without it, as Belial is by some interpreted; or one unprofitable and useless, yea, noxious and pernicious." },
      { reference: "Ezekiel 27:1", text: "This chapter contains a lamentation on Tyre; setting forth her former grandeur, riches, and commerce; her ruin and destruction; and the concern of others on that account." },
    ],
    [
      { reference: "2 Samuel 21:1", text: "That is, three years running, one after another; some think this, though here related, was before the rebellions of Absalom and Sheba, and not after, and there are several things which may incline to it, as that the sin of Saul should otherwise be so long unpunished, and that the bones of Saul and Jonathan were not sooner removed, here related." },
      { reference: "Ezekiel 28:1", text: "This chapter contains a prophecy of the destruction of the prince of Tyre; a lamentation for the king of Tyre; a denunciation of judgments on Zidon, and a promise of peace and safety to Israel." },
    ],
    [
      { reference: "2 Samuel 22:1", text: "These words are not in twenty second chapter of Second Samuel: the psalm there begins with Psalms 18:2. The psalmist here expresses his love to the Lord, and his continuance in it; that Jehovah the Father was, is, and ever will be the object of Christ's love, is certain." },
      { reference: "Ezekiel 29:1", text: "In the tenth year Jeconiah's captivity, and Zedekiah's reign. The Septuagint version has it, the twelfth year; and the Arabic version, the twelfth month; and the Septuagint version again, the first day of the month; and the Vulgate Latin, the eleventh day of it. This month was the month Tebet, and answers to part of December, and part of January." },
    ],
    [
      { reference: "2 Samuel 23:1", text: "Which refer not to the psalm in the preceding chapter, but to what follows; not the last words he spoke, for he said many things afterwards; for the advice he gave to Solomon, and the instructions to him about building the temple, were delivered after this time; but these were the last after he had finished the book of Psalms." },
      { reference: "Ezekiel 30:1", text: "Whether this prophecy was delivered about the time of that in the former part of the preceding chapter, namely, in the tenth year, tenth month, and twelfth day of it; or whether about the time that was which is recorded in the latter part of the chapter, in the seven and twentieth year of Jehoiachin's captivity, is not easy to say." },
    ],
    [
      { reference: "2 Samuel 24:1", text: "It had been kindled, and appeared before in sending a three years' famine among them for Saul's ill usage of the Gibeonites, 2 Samuel 21:1; and now it broke forth again, either for some secret sins committed, as Kimchi suggests, or for the rebellion of Absalom, and the insurrection of Sheba, in which multitudes of them joined; so Abarbinel." },
      { reference: "Ezekiel 31:1", text: "Of Zedekiah's reign, and Jeconiah's captivity: in the third month, in the first day of the month: the month Sivan, which began on the twentieth of our May, and answers to part of May, and part of June; this was about seven weeks after the former prophecy, and about five weeks before the destruction of Jerusalem." },
    ],
    [
      { reference: "1 Kings 1:1", text: "Was seventy years of age; for he was thirty years of age when he began to reign, and he reigned forty years, 2 Samuel 5:4; this was just the age of man, Psalms 90:10; and they covered him with clothes; not wearing apparel, but bed clothes; he seems to have been bedridden and paralytic: but he got no heat; by them." },
      { reference: "Ezekiel 32:1", text: "Of Jeconiah's captivity, above a year and a half after the taking of Jerusalem; the Syriac version reads in the eleventh year: in the twelfth month, in the first day of the month; the month Adar, which answers to part of our February, and part of March; the Septuagint version reads it the tenth month." },
    ],
    [
      { reference: "1 Kings 2:1", text: "The number of his days fixed and determined by the Lord, Job 14:5; and which might be perceived as drawing nigh, both by himself and others, through the growing infirmities of old age, decline of nature, and various symptoms of an approaching dissolution which were upon him; see Genesis 47:29. Abarbinel observes, that he is called only David, not King David." },
      { reference: "Ezekiel 33:1", text: "After the delivery of various prophecies concerning the ruin of other nations, the Ammonites, Tyrians, and Egyptians, a fresh prophecy comes from the Lord concerning the Jews: saying; as follows." },
    ],
  ],
  // October
  [
    [
      { reference: "1 Kings 3:1", text: "Pharaoh was a common name of the kings of Egypt, of whom no mention is made in Scripture from the times of Moses until this time; which may seem strange, when it is considered that that kingdom was a potent one, and near the land of Canaan." },
      { reference: "Ezekiel 34:1", text: "The date of this prophecy is not given; however, it seems to have been delivered after the destruction of Jerusalem; the causes of which are mentioned, the sins of the people and their governors, which the prophet is directed to expose: saying: as follows." },
    ],
    [
      { reference: "1 Kings 4:1", text: "As David his father was not at first, only over Judah, and as Solomon's successors were not, after the division of the kingdom under his son Rehoboam." },
      { reference: "Ezekiel 35:1", text: "After the prophecy concerning the shepherds of Israel, and the goats of the flock, and of their oppressions of the sheep and lambs, the weak of the flock; and concerning the Messiah, and the blessings of grace promised the church in the latter day; came another concerning the destruction of her enemies, under the name of Seir or Edom: saying: as follows." },
    ],
    [
      { reference: "1 Kings 6:1", text: "The Tyrian writers make it five hundred sixty years from hence; but this no doubt is tightest, which Junius reckons thus; forty years Israel were in the wilderness, seventeen under Joshua, two hundred ninety nine under the judges, eighty under Eli, Samuel, and Saul, forty under David, add to which the four years of Solomon, and they make four hundred eighty." },
      { reference: "Ezekiel 36:1", text: "The land of Judah, which was very mountainous, at least one part of it, called the hill country, Luke 1:39 and now the country being cleared of men through the captivity, and other desolating judgments, there were none but bare mountains to speak unto: or, \"prophesy concerning the mountains of Israel\"." },
    ],
    [
      { reference: "1 Kings 7:1", text: "He made more haste with the house of God than with his own, for that was but seven years in building; which showed greater regard to the honour of God then to his own glory, or even convenience; nor was this built till after that: and finished all his house; or houses he undertook to build, the singular for the plural." },
      { reference: "Ezekiel 37:1", text: "The Spirit of the Lord, a powerful impulse of his upon the prophet; the Targum interprets it a spirit of prophecy;: and carried me out in the Spirit of the Lord: out of the place where he was to another; not really, but visionally, as things appeared to him, and as they were represented to his mind by the Spirit of God." },
    ],
    [
      { reference: "1 Kings 8:1", text: "The judges in the several cities, or senators of the great sanhedrim, as others; though it is a question whether as yet there was such a court: and all the heads of the tribes; the princes of the twelve tribes: the chief of the fathers of the children of Israel; the principal men of the ancient families in every tribe." },
      { reference: "Ezekiel 38:1", text: "At the same time as the preceding prophecy did, as the copulative and shows; which predicts the restoration and conversion of the Jews; the union of their tribes under the King Messiah; and their settlement in their own land: and this respects some disturbance they should meet with upon it, for a short time, by a powerful enemy hereafter described: saying." },
    ],
    [
      { reference: "1 Kings 9:1", text: "Which was done in seven years, 1 Kings 6:38. and the king's house; his own palace, which was finished in thirteen years, 1 Kings 7:1, and all Solomon's desire which he was pleased to do." },
      { reference: "Ezekiel 39:1", text: "As he had been ordered to do before, and must still continue to do it: behold, I am against thee, O Gog; which is repeated for the confirmation of it, and to inject terror into him; for terrible it is to have God against any: the chief prince of Meshech and Tubal;, the Septuagint version adds \"Ros\"." },
    ],
    [
      { reference: "1 Kings 10:1", text: "Josephus calls her a queen of Egypt and Ethiopia; but Sheba was in the southern part of Arabia Felix; her name with the Ethiopians is Maqueda, and with the Arabic geographer Belequis. Some think that Sheba, or Saba, is not the name of a country, but of the queen herself." },
      { reference: "Ezekiel 40:1", text: "That is, from Jeconiah's captivity, from whence this prophet begins his dates: he calls it our captivity, because he himself was then carried captive; and this was twenty years after his first vision; see Ezekiel 1:1: in the beginning of the year, in the tenth day of the month." },
    ],
    [
      { reference: "1 Kings 11:1", text: "His love was a lustful and not a lawful one, and of women who were not only of foreign countries, but not his lawful wives, and these many: together with the daughter of Pharaoh; besides her, or as he loved her, and perhaps more; his sin was not that he loved her who was his lawful wife, but others with her." },
      { reference: "Ezekiel 41:1", text: "Having measured the porch into it, its posts, and gate. This is the body of the building, which was the \"frame\" of a city first shown, the principal fabric; for hitherto he had been only measuring the outward and inner courts, and their gates, and what were in them; but now he is come to the house itself, called a temple." },
    ],
    [
      { reference: "1 Kings 12:1", text: "After the death and internment of his father: for all Israel were come to Shechem to make him king: as was pretended, though in reality it was to seek occasion against him, and make Jeroboam king." },
      { reference: "Ezekiel 42:1", text: "After the dimensions of the gates and courts of this building had been shown, and that of itself, the holy and most holy place, with the ornaments thereof; the prophet is brought by his guide into the outward court, which encompassed the building to the north part of it; probably he came out of the north gate of the house into it." },
    ],
    [
      { reference: "1 Kings 13:1", text: "Whom Josephus calls Jadon, perhaps the same with Iddo, who is by the Jewish writers generally thought to be this man of God, and which may seem to be countenanced by 2 Chronicles 9:29 but cannot be, because this man was quickly slain, whereas Iddo lived after Rehoboam, and wrote his acts, first and last, nay, after Ahijah his son." },
      { reference: "Ezekiel 43:1", text: "The dimensions of this wonderful building being finished, the prophet's divine guide brought him from the wall about it, he had last measured, to the gate he first had him to, after he had observed to him the same wall, Ezekiel 40:5: even the gate that looketh toward the east." },
    ],
    [
      { reference: "1 Kings 14:1", text: "Being smitten of God with some disease, as a punishment of Jeroboam's sin; how long this was after the above things were done cannot be said." },
      { reference: "Ezekiel 44:1", text: "The prophet was brought by his divine guide, from the altar of burnt offerings, which stood before the house, where he had given him the dimensions of it, and the ordinances concerning it, to the temple or holy place, called the outward sanctuary, in distinction from the inward sanctuary, or holy of holies." },
    ],
    [
      { reference: "1 Kings 15:1", text: "That is, began to reign; and by this it appears that Rehoboam was in the eighteenth year of his reign when he died, for he and Jeroboam began their reign at the same time." },
      { reference: "Ezekiel 45:1", text: "This is not to be understood literally of the division of the land of Israel; which agrees not with the division of it begun by Moses, and finished by Joshua, upon his conquest of it, and the introduction of the people of Israel into it; nor was such a division as this made when the Jews returned from Babylon." },
    ],
    [
      { reference: "1 Kings 16:1", text: "The seer that reproved Asa, 2 Chronicles 16:7, so that this man was the son of a prophet then living, and was a young man; for we hear of him several years after reproving Jehoshaphat, 2 Chronicles 19:2, and as a writer of history, 2 Chronicles 20:34, the prophecy that came to him from the Lord was against Baasha; king of Israel." },
      { reference: "Ezekiel 46:1", text: "Which is premised, to raise the greater attention to what is about to be said: the gate of the inner court that looketh towards the east; the eastern gate of the inner court; the court of the priests, where stood the altar of burnt offerings, and where they offered the sacrifices for atonement." },
    ],
    [
      { reference: "1 Kings 17:1", text: "Which belonged partly to the Reubenites and Gadites, and partly to the half-tribe of Manasseh on the other side Jordan, where this prophet dwelt; but why he is called the Tishbite is not easy to say; what Kimchi observes seems right, that he was at first of a city called Toshab, and afterward's dwelt at Gilead." },
      { reference: "Ezekiel 47:1", text: "The door of the temple, even of the holy of holies; hither the prophet is said to be brought again, or \"brought back\"; for he was last in the corners of the outward court, viewing the kitchens or boiling places of the ministers." },
    ],
    [
      { reference: "1 Kings 18:1", text: "When two years and more were gone from the time the drought and famine began; or rather from the time of the prophets departure to the brook Cherith, which might be six months after the famine began: that the word of the Lord came to Elijah in the third year; of his absence from Ahab: saying, go show thyself unto Ahab." },
      { reference: "Ezekiel 48:1", text: "That shall inherit the land; and an account is given of each of the portions of it they shall have for an inheritance." },
    ],
    [
      { reference: "1 Kings 19:1", text: "What miracles he had wrought, how that not only fire came down from heaven, and consumed the sacrifice, but even the stones and dust of the altar, and licked up great quantities of water in the trench around it; and that it was at his prayer that rain came down from heaven in such abundance, of which she was sensible." },
      { reference: "Daniel 1:1", text: "At the close of it, and at the beginning of the fourth, which was the first of Nebuchadnezzar, Jeremiah 25:1. Jerusalem seems to have been taken twice in his time, and two captivities in it: the first was in the third or fourth year of his reign." },
    ],
    [
      { reference: "1 Kings 20:1", text: "This was Benhadad the second, the son of that Benhadad, to whom Asa sent to help him against Baasha, 1 Kings 15:18 and there were thirty and two kings with him; these were heads of families, so called, and at most governors of cities under Benhadad; petty princes, such as were in the land of Canaan in Joshua's time." },
      { reference: "Daniel 2:1", text: "It was in the first year of Nebuchadnezzar's reign that Daniel was carried captive, Jeremiah 25:1, three years Daniel had been under tutors; at the end of which he was presented to the king, as is related in the preceding chapter; and yet the following dream was in the second of his reign." },
    ],
    [
      { reference: "1 Kings 21:1", text: "After the two battles with the king of Syria, in which Ahab was victorious, and after he had let Benhadad, a blasphemer, and injurious to him, go free: that Naboth the Jezreelite had a vineyard, which was in Jezreel; of which place or \"who was in Jezreel\"." },
      { reference: "Daniel 3:1", text: "Not of solid gold; but either of a plate of gold, and hollow within; or of wood overlaid with gold; for otherwise it must have took up a prodigious quantity of gold to make an image of such dimensions as follow; this be ordered his statuaries or workmen to make for him." },
    ],
    [
      { reference: "1 Kings 22:1", text: "From the time that Benhadad made a covenant with Ahab; not three full years, but part of them: it was threatened by Elijah from the Lord, that Ahab's life should go for Benhadad's, because he had let him, go, 1 Kings 22:42, but because of his humiliation, as is thought by Ben Gersom and others, it was respited for those three years." },
      { reference: "Daniel 4:1", text: "This chapter was written by Nebuchadnezzar himself; and was either taken out of his archives, or given by him to Daniel, who under divine inspiration inserted it into this work of his." },
    ],
    [
      { reference: "2 Kings 1:1", text: "Which had been in subjection to them from the times of David, 2 Samuel 8:2 refusing to pay a tribute as they had done; taking advantage of Ahab's ill success with the king of Syria, and of his death, and the condition and circumstances of his successor." },
      { reference: "Daniel 5:1", text: "This king was not the immediate successor of Nebuchadnezzar, but Evilmerodach, Jeremiah 52:31, who, according to Ptolemy's canon, reigned two years; then followed Neriglissar, his sister's husband, by whom he was slain, and who usurped the throne, and reigned four years." },
    ],
    [
      { reference: "2 Kings 2:1", text: "Thereby lifting him up from the earth, and which, as it was the purpose and will of God, Elijah had notice of, as appears by his motions to different places, under a divine direction." },
      { reference: "Daniel 6:1", text: "This is the same Darius mentioned in the latter part of the preceding chapter; who, as soon as he took the kingdom of Babylon, divided it into a hundred and twenty provinces, as Jacchiades observes; as was the manner of the Medes and Persians." },
    ],
    [
      { reference: "2 Kings 3:1", text: "So that the two years of the reign of his brother Ahaziah were not complete, only part of the seventeenth and part of the eighteenth of Jehoshaphat, since he began to reign in his seventeenth year, at the beginning of that, and died towards the close of the eighteenth, when Jehoram succeeded him, see 1 Kings 22:51, and reigned twelve years." },
      { reference: "Daniel 7:1", text: "Daniel having finished the historical part of his book, and committed to writing what was necessary concerning himself and his three companions, and concerning Nebuchadnezzar, Belshazzar, and Darius the Mede, proceeds to the prophetic part, and goes back to the first year of Belshazzar's reign, seventeen years before his death, and the fall of the Babylonish monarchy last mentioned." },
    ],
    [
      { reference: "2 Kings 4:1", text: "This, according to the Targum, was the wife of Obadiah, who had hid the prophets by fifty in a cave in the times of Ahab; and so Josephus, and it is the commonly received notion of the Jewish writers." },
      { reference: "Daniel 8:1", text: "Which some say was the last year of his reign; but, according to Ptolemy's canon, he reigned seventeen years; and so says Josephus; however, this, as well as the preceding vision, were seen before what happened recorded in the \"fifth\" and \"sixth\" chapters." },
    ],
    [
      { reference: "2 Kings 5:1", text: "The general of Benhadad's army; for he was now king of Syria, though some think Hazael his successor was: was a great man with his master; high in his favour and esteem: and honourable; not only acceptable to the king, and loaded with honours by him, but greatly respected by all ranks and degrees among the people." },
      { reference: "Daniel 9:1", text: "This is the same with Darius the Median, that took the kingdom after the death of Belshazzar; so called, to distinguish him from Darius the Persian; and yet Porphyry has the gall to assert that this was Darius the Persian, under whom the temple was built, that Daniel might appear to live later than he did." },
    ],
    [
      { reference: "2 Kings 6:1", text: "Or the disciples of the prophets, as the Targum: behold now, the place where we dwell with thee is too strait for us: their numbers were so increased, that there was not room enough for them in the house they dwelt in with the prophet." },
      { reference: "Daniel 10:1", text: "Not of his being king of Persia only, but of the Medopersian empire, after he had subdued the Babylonian empire, and annexed it to his dominions; and this is not to be reckoned from the time of his taking Babylon, and putting the government of it into the hands of his uncle Darius, with whom he jointly reigned." },
    ],
    [
      { reference: "2 Kings 7:1", text: "This he said to the king and those that were with him: thus saith the Lord, tomorrow, about this time; which very probably was the forenoon: shall a measure of fine flour be sold for a shekel; \"a seah\", the measure here spoken of, or \"saturn\", according to some, was a gallon and an half." },
      { reference: "Daniel 11:1", text: "These words more properly belong to the preceding chapter, and should have concluded that, and the \"eleventh\" chapter should have begun in the next verse; and they are not the words of Daniel, as Jerom and others; but of the angel telling Daniel, not only what he had been lately doing, and would do in the court of Persia for his people." },
    ],
    [
      { reference: "2 Kings 8:1", text: "His hostess at Shunem, 2 Kings 4:8 the following he said to her, not after the famine in Samaria, but before it, as some circumstances show: saying, arise, and go thou and thine household, and sojourn wheresoever thou canst sojourn; with the greatest safety to her person and property, and with the least danger to her moral and religious character." },
      { reference: "Daniel 12:1", text: "The Archangel, who has all the angels of heaven under him, and at his command, the Son of God, our Lord Jesus Christ; who is as God, as the name signifies, truly and really God, and equal in nature, power, and glory, to his divine Father: \"he shall stand up\"." },
    ],
    [
      { reference: "2 Kings 9:1", text: "Who the Jews generally say was Jonah the son of Amittai: and said, gird up thy loins; his loose and long garments about his loins, for quicker dispatch in travelling: and take this box of oil in thine hand; for an use after directed to: and go to Ramothgilead." },
      { reference: "Hosea 1:1", text: "Whose name is the same with Joshua and Jesus, and signifies a saviour; he was in some things a type of Christ the Saviour, and prophesied of him, and salvation by him; and was the instrument and means of saving men, as all true prophets were, and faithful ministers of the word are." },
    ],
    [
      { reference: "2 Kings 10:1", text: "These might not be all his immediate sons, but some of them his grandsons, as such are sometimes called in Scripture: and Jehu wrote letters, and sent to Samaria, unto the rulers of Jezreel." },
      { reference: "Hosea 2:1", text: "These words are to be considered either in connection with the latter part of the preceding chapter, and as directed to the sons of the living God, who had not been, but now were, \"Ammi\", the Lord's people; and who had not, but now have, \"Ruhamah\", obtained mercy." },
    ],
    [
      { reference: "2 Kings 12:1", text: "So that he reigned twenty one or twenty two years contemporary with Jehu's reign, for Jehu reigned twenty eight years: and forty years reigned he in Jerusalem; the same number of years David and Solomon reigned: and his mother's name was Zibiah of Beersheba; a city in the tribe of Simeon, in the extreme part of the land of Canaan southward." },
      { reference: "Hosea 3:1", text: "Or, as the Targum, \"the Lord said unto me again\"; for the word yet or again is to be joined to this, and not the following clause; and shows that this is a new vision, prophecy, or parable, though respecting the same persons and things: go, love a woman beloved of her friend, yet an adulteress." },
    ],
    [
      { reference: "2 Kings 13:1", text: "The same year he was so zealous and busy in repairing the temple, 2 Kings 12:6, Jehoahaz the son of Jehu began to reign over Israel in Samaria; whereas Joash began to reign in the seventh year of Jehu, and Jehu reigned but twenty eight years, 2 Kings 10:36, and 2 Kings 12:1, this could be but the twenty first of Joash." },
      { reference: "Hosea 5:1", text: "Though idolatrous ones, who called themselves priests, and were reckoned so by others, though not of the tribe of Levi, but such as Jeroboam had made priests, or were their successors." },
    ],
  ],
  // November
  [
    [
      { reference: "2 Kings 14:1", text: "As Joash king of Israel began to reign in the thirty seventh of Joash king of Judah, 2 Kings 13:10, who reigned forty years, Amaziah must therefore begin his reign in the fourth of Joash king of Israel; this therefore must be understood of his second year after he reigned alone, for he reigned two or three years in his father's lifetime." },
      { reference: "Hosea 7:1", text: "Or rather, \"when I healed Israel\"; for this is not to be understood of a velleity, wish, or desire of healing and saving them, as Jarchi; nor of a bare attempt to do it by the admonitions of the prophets, and by corrections in Providence; but of actual healing them." },
    ],
    [
      { reference: "2 Kings 15:1", text: "Now Amaziah lived only to the fifteenth year of Jeroboam, 2 Kings 14:2 in which year, and not in his twenty seventh, it might be thought Azariah his son began to reign. There are various ways taken to remove this difficulty, not to take notice of a corruption of numbers, \"twenty seven for seventeen\", which some insist on." },
      { reference: "Hosea 8:1", text: "This chapter treats of the sins and punishment of Israel for them, as the preceding; it is threatened and proclaimed that an enemy should come swiftly against them, because of their transgression of the covenant and law of God, Hosea 8:1; their hypocrisy is exposed, Hosea 8:2." },
    ],
    [
      { reference: "2 Kings 16:1", text: "Jotham began to reign in the second of Pekah, and he reigned sixteen years, and therefore his last year would fall in the eighteenth of Pekah; but as his first year might be at the beginning of the second of Pekah, his last was towards the end of the seventeenth of Pekah's, as here; see 2 Kings 15:32." },
      { reference: "Hosea 9:1", text: "But rather mourn and lament, since such a load of guilt lay upon them, and they had so highly provoked the Lord to anger by their sins, and punishment would quickly be inflicted on them; and though they might be now in prosperity, through Jeroboam's success against their enemies, who by his victories had enlarged their border." },
    ],
    [
      { reference: "2 Kings 17:1", text: "In this account there is some difficulty, since it was in the twentieth of Jotham, that is, the fourth of Ahaz, that Hosea conspired against Pekah king of Israel, and slew him, when it might be reasonably thought he began his reign." },
      { reference: "Hosea 10:1", text: "The people of Israel are often compared to a vine, and such an one from whence fruit might be expected, being planted in a good soil, and well taken care of; see Psalms 80:8; but proved an \"empty vine\", empty of fruit; not of temporal good things, for a multitude of such fruit it is afterwards said to have." },
    ],
    [
      { reference: "2 Kings 18:1", text: "That is, in the third year of his rebelling against the king of Assyria, when he shook off his yoke, and refused to be tributary to him any longer, see 2 Kings 17:1, that Hezekiah the son of Ahaz king of Judah began to reign." },
      { reference: "Hosea 11:1", text: "Or, \"for Israel was a child\"; a rebellious and disobedient one, therefore his king was cut off in a morning, and he has been, and will be, without a king many days; yet still \"I loved him\": or, \"though Israel was a child\"; a weak, helpless, foolish, and imprudent one, \"yet I loved him\": or, \"when a child\"." },
    ],
    [
      { reference: "2 Kings 19:1", text: "The report of Rabshakeh's speech, recorded in the preceding chapter, that he rent his clothes, and covered himself with sackcloth; rent his clothes because of the blasphemy in the speech; and he put on sackcloth, in token of mourning, for the calamities he feared were coming on him and his people: and he went into the house of the Lord." },
      { reference: "Hosea 12:1", text: "Which will be no more profitable and beneficial to him than wind is to a man that opens his mouth, and fills himself with it: the phrase is expressive of labour in vain, and of a man's getting nothing by all the pains he takes; the same with sowing the wind, and reaping the whirlwind, Hosea 8:7." },
    ],
    [
      { reference: "2 Kings 20:1", text: "This was about the time that Sennacherib invaded Judea, threatened Jerusalem with a siege, and his army was destroyed by an angel from heaven; but, whether it was before or after the destruction of his army, interpreters are not agreed." },
      { reference: "Hosea 13:1", text: "Or, with trembling, as Jarchi: so Jeroboam, who was of the tribe of Ephraim, spake before Solomon, a great king, as he observes. R. Moses the priest interprets it of Jeroboam; but it may be understood of the tribe in general, and especially of the heads of it, at anytime before it fell into idolatry." },
    ],
    [
      { reference: "2 Kings 21:1", text: "So that he was born three years after Hezekiah's recovery from his sickness, and in the seventeenth year of his reign: and reigned fifty five years in Jerusalem: among which must be reckoned the time of his captivity in Babylon; his reign was the longest of any of the kings of Judah: and his mother's name was Hephzibah." },
      { reference: "Hosea 14:1", text: "From whom they had revolted and backslidden; whose worship and service they had forsaken, and whose word and ordinances they had slighted and neglected, and had served idols, and had given into idolatry, superstition, and will worship." },
    ],
    [
      { reference: "2 Kings 22:1", text: "And must be born when his father was but sixteen, for Amon lived but twenty four years, 2 Kings 21:19, and he reigned thirty and one years in Jerusalem; and so must die at thirty nine years of age: and his mother's name was Jedidah, the daughter of Adaiah of Boscath; a city of the tribe of Judah." },
      { reference: "Joel 1:1", text: "Who this Pethuel was is not known; Jarchi takes him to be the same with Samuel the prophet, who had a son of this name, 1 Samuel 8:2; and gives this reason for his being called Pethuel, because in his prayer he persuaded God." },
    ],
    [
      { reference: "2 Kings 23:1", text: "This chapter treats of Josiah's reading the book of the law, and of him and the people renewing the covenant with God, 2 Kings 23:1, and of his removing idols and idolatry in every shape, and witchcraft, out of the land, which he did in the sincerity of his heart, 2 Kings 23:4." },
      { reference: "Joel 2:1", text: "This is spoken to the priests, whose business it was to blow the trumpets for calling solemn assemblies to meet in Zion, the temple built there, called from thence the holy mountain of God." },
    ],
    [
      { reference: "2 Kings 24:1", text: "Against Jerusalem; this was in the latter end of the third, or the beginning of the fourth of Jehoiakim's reign, and the first of Nebuchadnezzar, Jeremiah 25:1, when Jehoiakim was taken, but restored upon promise of subjection and obedience, and hostages given, at which time Daniel and his companions were carried captive, with some of the vessels of the temple." },
      { reference: "Joel 3:1", text: "Which Kimchi refers to the times of the Messiah; and is true of the latter times of the Messiah, of his spiritual reign yet to come: when I shall bring again the captivity of Judah and Jerusalem: not from the Edomites, Tyrians, and Philistines, that had carried them captive in the times of Ahaz." },
    ],
    [
      { reference: "2 Kings 25:1", text: "In this chapter is an account of the siege, taking, and burning of the city of Jerusalem, and of the carrying captive the king and the inhabitants to Babylon, 2 Kings 25:1, as also of the pillars and vessels of the temple brought thither, 2 Kings 25:13 and of the putting to death several of the principal persons of the land." },
      { reference: "Amos 1:1", text: "Not which he spoke of or for himself, but from the Lord; all the prophecies, visions, and revelations made unto him, are intended: who was among the herdsmen of Tekoa; which was not in the tribe of Asher, as Kimchi; nor of Zebulun, as Pseudo-Epiphanius; but in the tribe of Judah, 2 Chronicles 11:5." },
    ],
    [
      { reference: "1 Chronicles 1:1", text: "These first four verses exactly agree with the account of the antediluvian patriarchs in Genesis 5:1, the first letter in Adam is larger than usual, as a memorial, as Buxtorf observes, of the first and only man, from whence mankind had their beginning, and whose history the author had undertaken to write." },
      { reference: "Amos 2:1", text: "Or the Moabites, who descended from the eldest son of Lot, by one of his daughters; and, though related, were great enemies to the Israelites; they sent for Balaam to curse them when on their borders, and greatly oppressed them in the times of the judges: and for four, I will not turn away the punishment thereof." },
    ],
    [
      { reference: "1 Chronicles 3:1", text: "The six following born in Hebron, who are reckoned in the same order as in 2 Samuel 3:2, only here the second son is called Daniel, who there goes by the name of Chileab; he had two names, the reason of which see there." },
      { reference: "Amos 3:1", text: "The prophecy against Israel begins in the preceding chapter, where notice is taken of their sins, at least some of them, and of their aggravated circumstances, and sure destruction; and here they are called upon to hearken and listen to what the Lord by his prophet had spoken, and was about to speak unto them." },
    ],
    [
      { reference: "1 Chronicles 5:1", text: "Are as follow in 1 Chronicles 5:3 where the account begins; for what comes between this and that is in a parenthesis: for he was the firstborn; of Jacob by his wife Leah; that must be owned, and Jacob allows it, Genesis 49:3 and yet the genealogy in this book begins not with him, as might on that account be expected." },
      { reference: "Amos 4:1", text: "Or \"cows of Bashan\"; a country beyond Jordan, inhabited by the tribes of Gad and Reuben, and the half tribe of Manasseh, very fruitful of pasturage, and where abundance of fat cattle were brought up; to whom persons of distinction, and of the first rank, are here compared." },
    ],
    [
      { reference: "1 Chronicles 7:1", text: "The same number is given, Genesis 46:13 with a small variation of two of their names, there called Phuvah and Job, from whence so many families sprang, mentioned Numbers 26:23, where the names are the same." },
      { reference: "Amos 5:1", text: "And which was not his own word, but the word of the Lord; and which he took up, by his direction as a heavy burden as some prophecies are called, and this was; and which, though against them, a reproof for their sins, and denunciation of punishment for them, yet was to be heard." },
    ],
    [
      { reference: "1 Chronicles 9:1", text: "Not now by the writer of this book in the preceding chapters; for two of the tribes are not reckoned at all, and the rest but in part; but there had been kept an exact account of them: and, behold, they were written in the book of the kings of Israel." },
      { reference: "Amos 6:1", text: "Or \"secure\" there; which was a strong hold, the city of David, the seat of the kings of Judah; where their court was kept, and the princes and chief men resided and thought themselves safe, the place being well fortified with walls, towers, and bulwarks: or \"at ease\"; that is, in easy, prosperous, comfortable circumstances of life." },
    ],
    [
      { reference: "1 Chronicles 11:1", text: "This chapter treats of David's being anointed king by all Israel, 1 Chronicles 11:1, which agrees with 2 Samuel 5:1 and of his taking Jerusalem from the Jebusites, 1 Chronicles 11:4 the account of which we have 2 Samuel 5:6." },
      { reference: "Amos 7:1", text: "What follows in this and the two chapters, before the prophet delivered what he heard from the Lord; now what he saw, the same thing, the ruin of the ten tribes, is here expressed as before, but in a different form; before in prophecy, here in vision, the more to affect and work upon the hearts of the people." },
    ],
    [
      { reference: "1 Chronicles 13:1", text: "With the chiliarchs and centurions, and every officer in that large body of armed men in every tribe, who met to make and crown him king: for at that time was this consultation had, and therefore is connected with it; though the affair advised about was not yet done, as Dr. Lightfoot observes, and was not done until some considerable time afterwards." },
      { reference: "Amos 8:1", text: "Another vision, which is the fourth, and after the following manner: and, behold, a basket of summer fruit; not of the first ripe fruit, but of such as were gathered at the close of the summer, when autumn began. So the Targum, \"the last of the summer fruit;\" such as were fully ripe, and would not keep till winter." },
    ],
    [
      { reference: "1 Chronicles 15:1", text: "With the help of the masons and carpenters Hiram sent him, 1 Chronicles 14:1, the royal palace is meant, with all the apartments in it, which were many and large, as so great a family he had required, and with all the out houses to it necessary for his servants, and their offices." },
      { reference: "Amos 9:1", text: "Either upon the altar of burnt offerings in the temple of Jerusalem, whither he had removed from the cherubim; signifying his being about to depart, and that he was displeased, and would not be appeased by sacrifice." },
    ],
    [
      { reference: "1 Chronicles 16:1", text: "Into the city of David, the strong hold of Zion: and set it in his place, in the midst of the tabernacle that David had pitched for it: or \"stretched out\"; for this was not the tabernacle of Moses, David pitched any where; that was at this time at Gibeon, where it continued to the time of Solomon, 1 Chronicles 21:29." },
      { reference: "Obadiah 1:1", text: "Or the prophecy, as the Targum; which was delivered unto him by the Lord in a vision; it was not what he fancied or dreamed of, but what he saw, what he had a clear discovery and revelation of made unto his mind; hence prophets are sometimes called \"seers\". This was a single prophecy." },
    ],
    [
      { reference: "1 Chronicles 17:1", text: "This chapter contains an account of David's intention to build an house for God, which, he signified to Nathan the prophet, who first encouraged him to it." },
      { reference: "Jonah 1:1", text: "Or, \"and the word of the Lord was\"; not that this is to be considered as connected with something the prophet had on his mind and in his thoughts when he began to write this book; or as a part detached from a prophecy not now extant." },
    ],
    [
      { reference: "1 Chronicles 18:1", text: "The eighteenth and nineteenth chapters are the same with 2 Samuel 8:1 with very little variations, which are observed in the notes on them, to which the reader is referred." },
      { reference: "Jonah 2:1", text: "Though Jonah had been a praying man, being a good man, and a prophet of the Lord, yet it seems he had not prayed for some time; being disobedient to the will of God, he restrained prayer before him; all the while he was going to Joppa he prayed not." },
    ],
    [
      { reference: "1 Chronicles 19:1", text: "The eighteenth and nineteenth chapters are the same with 2 Samuel 8:1 with very little variations, which are observed in the notes on them, to which the reader is referred." },
      { reference: "Jonah 3:1", text: "Jonah having been scourged by the Lord for his stubbornness and disobedience, and being humbled under the mighty hand of God, is tried a second time, whether he would go on the Lord's errand, and do his business; and his commission is renewed, as it was necessary it should." },
    ],
    [
      { reference: "1 Chronicles 21:1", text: "Excepting the three last verses, is contained in 2 Samuel 24:1 with some few variations, which are there observed; see the notes." },
      { reference: "Jonah 4:1", text: "Jonah was \"mirabilis homo\", as one calls him, an \"amazing man\"; the strangest, oddest, and most out of the way man, for a good man and a prophet, as one shall ever hear or read of." },
    ],
    [
      { reference: "1 Chronicles 22:1", text: "Within himself, or to some principal persons about him: this is the house of the Lord God; the place where the temple was to be built, hinted at in Deuteronomy 12:5 and elsewhere; the meaning is, here, or in \"this\" place, shall be the house of God, so Noldius, for as yet there were none." },
      { reference: "Micah 1:1", text: "So called, either from Mareshah, mentioned Micah 1:15; and was a city in the tribe of Judah, Joshua 15:44; as the Targum, Jarchi, Kimchi, and Zacutus; or rather from Moresheth, from which Moreshethgath, Micah 1:14; is distinguished; which Jerom says was in his time a small village in the land of Palestine, near Eleutheropolis." },
    ],
    [
      { reference: "1 Chronicles 23:1", text: "Perhaps was now in the last year of his age, about seventy years old, though before he was bedridden; see 1 Chronicles 28:2, he made Solomon his son king over Israel; declared him to be his successor; this was before the affair of Adonijah, for then he ordered him to be anointed king, and placed on the throne." },
      { reference: "Micah 2:1", text: "Any kind of iniquity; idolatry, or worshipping of idols, for the word is used sometimes for an idol; or the sin of uncleanness, on which the thoughts too often dwell in the night season; or coveting of neighbours' goods, and oppressing the poor; sins which are instanced in Micah 2:2." },
    ],
    [
      { reference: "1 Chronicles 24:1", text: "Into the classes or courses following: the sons of Aaron; Nadab and Abihu, Eleazar and Ithamar; 1 Chronicles 6:3, these were the immediate sons of Aaron; but the division or distribution of them into classes are of their posterity in the times of David, who descended from the two latter." },
      { reference: "Micah 3:1", text: "This seems to be a new sermon or discourse, delivered at another time and to another people than the preceding for, as that chiefly concerns the ten tribes, this the two tribes of Judah and Benjamin, and was spoken to them in the times of Hezekiah, as appears from Jeremiah 26:18." },
    ],
    [
      { reference: "1 Chronicles 26:1", text: "Or doorkeepers, whose business it was to open and shut the doors of the temple, to keep all impure and improper persons from entering into it, or any of the vessels being carried out of it, and to prevent tumults and riots about it." },
      { reference: "Micah 4:1", text: "It appears by the adversative but, with which these words are introduced, that they have a dependence upon and a connection with the last of the preceding chapter." },
    ],
    [
      { reference: "1 Chronicles 28:1", text: "Whose names are given in 1 Chronicles 27:16 and the captains of the companies that ministered to the king by course; monthly, each having 24,000 men under him, whose names are expressed, 1 Chronicles 27:2 and the captains over the thousands; of which there were twenty four in a course, at the head of each 1000, under the chief captain." },
      { reference: "Micah 5:1", text: "Not Jerusalem, full of people, called to draw out their forces, and fall upon the enemy besieging them, whether Chaldeans or Romans; but rather the Babylonians, whose armies were large, and their troops numerous." },
    ],
  ],
  // December
  [
    [
      { reference: "1 Chronicles 29:1", text: "Having finished what he had to say to Solomon, he addressed the congregation again: Solomon my son, whom alone God hath chosen; both to be king, and to build the temple is yet young and tender; see 1 Chronicles 22:5 and the work is great." },
      { reference: "Micah 6:1", text: "Here begins a new discourse, and with an address of the prophet to the people of Israel, to hear what the Lord had to say to them by way of reproof for their sins now, as they had heard before many great and precious promises concerning the Messiah, and the happiness of the church in future time." },
    ],
    [
      { reference: "2 Chronicles 1:1", text: "Well settled and established on the throne of his father, after the death of some persons, from whom he might expect trouble, see 1 Kings 2:46 and the Lord God was with him; directing and instructing him, prospering and succeeding him: the Targum is, \"the Word of the Lord was his help:\" and magnified him exceedingly; see 1 Chronicles 29:25." },
      { reference: "Micah 7:1", text: "Alas for me unhappy man that I am, to live in such an age, and among such a people, as I do! this the prophet says in his own name, or in the name of the church and people of God in his time; so Isaiah, who was contemporary with him, Isaiah 6:5; see also Psalms 120:5." },
    ],
    [
      { reference: "2 Chronicles 2:1", text: "For the worship and service of God, and for his honour and glory, being directed, enjoined, and encouraged to it by his father David: and an house for his kingdom; for a royal palace for him, and his successors, first the one, and then the other; and in this order they were built." },
      { reference: "Nahum 1:1", text: "Of the city of Nineveh, and the greatness of it,;; Jonah was sent to this city to threaten it with ruin for its sins; at that time the king and all his people humbled themselves and repented, and the threatened destruction was averted; but they relapsing to their former iniquities, this prophet foretells what would be their certain fate." },
    ],
    [
      { reference: "2 Chronicles 3:1", text: "These two chapters give an account of the building of the temple, of the materials, parts, and form of it, and of things belonging to it, and which agrees with 1 Kings 6:1 see the notes there; only here, 1 Chronicles 3:1, mention is made of the particular place where it was built, Mount Moriah." },
      { reference: "Nahum 2:1", text: "O Nineveh, or land of Assyria; for this is not to be understood of Sennacherib's coming up against Jerusalem, as Kimchi; but of Nebuchadnezzar against Nineveh, as Aben Ezra; not Nebuchadnezzar the great, who, the Jewish chronologers say, took Nineveh in the first year of his reign." },
    ],
    [
      { reference: "2 Chronicles 5:1", text: "The words with which chapter five begins are the same with 1 Kings 7:51, and what is contained in that and chapter six is much the same with 1 Kings 8:1 on which see the notes." },
      { reference: "Nahum 3:1", text: "Nineveh, in which many murders were daily committed; innocent blood shed; the lives of men taken away, under the colour of justice, by false witnesses, and other unlawful methods; and which was continually making war with neighbouring nations, and shedding their blood, which it stuck not at, to enlarge its wealth and dominions; and therefore \"woe\" is denounced against it." },
    ],
    [
      { reference: "2 Chronicles 6:12", text: "The words with which chapter five begins are the same with 1 Kings 7:51, and what is contained in that and chapter six is much the same with 1 Kings 8:1 on which see the notes." },
      { reference: "Habakkuk 1:1", text: "This prophecy is called a \"burden\", or something took up and carried, being what the prophet received from the Lord, and went with to the people of the Jews, and was a heavy burdensome prophecy to them; declaring the calamities that should come upon them by the Chaldeans, who would invade their land, and carry them captive." },
    ],
    [
      { reference: "2 Chronicles 7:1", text: "The prayer recorded in the preceding chapter: the fire came down from heaven and consumed the burnt offering and the sacrifices; which was the token God gave of his acceptance of them, of which there had been several instances before, Leviticus 9:24, 1 Kings 18:38, and the glory of the Lord filled the house." },
      { reference: "Habakkuk 2:1", text: "These are the words of the prophet: so the Targum introduces them, \"the prophet said;\" and this he said in character as a watchman, as all the prophets were." },
    ],
    [
      { reference: "2 Chronicles 8:1", text: "From the time Solomon first began to build: when Solomon had built the two houses, the house of the Lord, and the king's house; the first was seven years in building, and the other thirteen; in all twenty." },
      { reference: "Habakkuk 3:1", text: "Of the name, character, and office of the prophet, This chapter is entitled a \"prayer\" of his, a supplicatory one, put up in an humble and earnest manner, and in the exercise of faith, and under the influence of a spirit of prophecy." },
    ],
    [
      { reference: "2 Chronicles 9:1", text: "The ninth chapter is the same with 1 Kings 10:1 excepting 2 Chronicles 9:26, which agrees with 1 Kings 4:21, the same with 1 Kings 11:41, only in 2 Chronicles 9:29 it is more largely expressed that the acts of Solomon's reign were written in the book of Nathan the prophet, and in the prophecy of Ahijah the Shilonite." },
      { reference: "Zephaniah 1:1", text: "This is the title of the book, which expresses the subject matter of it, the word of the Lord; the word of prophecy from the Lord, as the Targum; and shows the divine authority of it; that it was not of himself, nor from any man, but was of God; as well as describes the penman of it by his descent." },
    ],
    [
      { reference: "2 Chronicles 10:1", text: "After the death and internment of his father: for all Israel were come to Shechem to make him king: as was pretended, though in reality it was to seek occasion against him, and make Jeroboam king." },
      { reference: "Zephaniah 2:1", text: "This is said to the people of the Jews in general; that whereas the judgments of God were coming upon them, as predicted in the preceding chapter Zephaniah 1:1, it was high time for them to get together, and consider what was to be done at such a juncture." },
    ],
    [
      { reference: "2 Chronicles 11:1", text: "After he had been at Shechem, and had given his answer to the request of the men of Israel, upon which they revolted from him: this and the three following verses are the same with 1 Kings 12:21." },
      { reference: "Zephaniah 3:1", text: "Meaning the city of Jerusalem, and its inhabitants; not as before the Babylonish captivity, but after their return from it, under the second temple, as Abarbinel owns; and even as in the times before and at the coming of Christ, and the preaching of his apostles among them." },
    ],
    [
      { reference: "2 Chronicles 13:1", text: "That is, began to reign; and by this it appears that Rehoboam was in the eighteenth year of his reign when he died, for he and Jeroboam began their reign at the same time." },
      { reference: "Haggai 1:1", text: "That is, of Persia; he is spoken of as if he was the only king in the world; and indeed he was the then greatest king in it; and therefore is emphatically called \"the king\". This was not Darius the Mede, as Genebrard; who was contemporary with Cyrus, and partner in the kingdom." },
    ],
    [
      { reference: "2 Chronicles 14:1", text: "So Abijah slept with his fathers, 1 Kings 15:8 and Asa his son reigned in his stead; in his days the land was quiet ten years; the Targum is, the land of Israel; but much better the Septuagint, the land of Judah." },
      { reference: "Haggai 2:1", text: "The month Tisri, which answers to part of September and part of October: in the one and twentieth day of the month; being a month, wanting three days, from the time the Jews came and worked in the house of the Lord, Haggai 1:14 it was toward the close of the feast of tabernacles: see Leviticus 23:34." },
    ],
    [
      { reference: "2 Chronicles 16:1", text: "How this is to be reconciled with the reign of Baasha, which was but twenty four years, and was begun in the third of Asa, and therefore must have been dead nearly ten years before this year of Asa's reign, where, and in the following verses, are the same things related as here, to the end of the sixth verse." },
      { reference: "Zechariah 1:1", text: "The month Marchesvan, called the month Bul, in 1 Kings 6:38 which answers to part of our October, and part of November: this was but two months from the first prophecy of Haggai, Haggai 1:1 and but a few days after his second, Haggai 2:1 so near were the prophecies of these two prophets together: in the second year of Darius." },
    ],
    [
      { reference: "2 Chronicles 17:1", text: "In the stead of Asa his father: and strengthened himself against Israel; the ten tribes, by fortifying his cities, building castles, raising and keeping a large standing army, as the latter part of this chapter shows, and the next verse." },
      { reference: "Zechariah 2:1", text: "And saw a third vision; which, as Kimchi owns, refers to the times of the Messiah; though it might be of use to the Jews then present, to encourage them to expect the rebuilding of Jerusalem, in a literal sense: and behold a man with a measuring line in his hand: by whom is meant, not Nehemiah, nor Zerubbabel." },
    ],
    [
      { reference: "2 Chronicles 18:1", text: "Still more and more, see 2 Chronicles 17:5, and which moved Ahab to desire friendship and affinity with him, to which Jehoshaphat agreed: and joined affinity with Ahab; king of Israel, married his son Joram to Athaliah, a daughter of Ahab by Jezebel of Zidon; which marriage proved of bad consequence to Jehoshaphat and his family." },
      { reference: "Zechariah 3:1", text: "Who was one that came up out of the captivity, and was principally concerned in building the temple, and had many enemies to obstruct him in it; and who falling into sin, or his sons, in marrying strange wives, Ezra 10:18, which he might connive at, Satan was ready to catch it up, and accuse him before God." },
    ],
    [
      { reference: "2 Chronicles 19:1", text: "From Ramothgilead, after Ahab was slain: to his house in peace in Jerusalem; to his palace there in safety, having narrowly escaped losing his life in the battle." },
      { reference: "Zechariah 4:1", text: "See Zechariah 1:9: came again, and waked me, as a man that is wakened out of his sleep; into which he fell, after he had had the former vision; see Daniel 8:18." },
    ],
    [
      { reference: "2 Chronicles 21:1", text: "In the city of Sion, where David, Rehoboam, Abijam, and Asa, were buried: and Jehoram his son reigned in his stead; who was now thirty two years of age, and he reigned ten years." },
      { reference: "Zechariah 5:1", text: "The prophet turned himself from looking upon the candlestick and olive branches, having had a full and clear understanding of them, and looked another way, and saw another vision: and behold a flying roll, a volume or book flying in the air; it being usual for books, which were written on parchment, to be rolled up in the form of a cylinder." },
    ],
    [
      { reference: "2 Chronicles 22:1", text: "He being the only surviving one of the sons of Jehoram, the same with Jehoahaz, 2 Chronicles 21:17 who was saved when the rest were taken captive and slain, by his mother Athaliah, and he made his escape, and that she also escaped is clear from 2 Chronicles 22:10 for the band of men that came with the Arabians to the camp." },
      { reference: "Zechariah 6:1", text: "When he saw another vision, as follows: and, behold, there came four chariots; by which are meant, not the four Gospels; rather the apostles of Christ, who had their commission from Christ; were sent into all the world by him, and carried his name and Gospel thither." },
    ],
    [
      { reference: "2 Chronicles 24:1", text: "So that he reigned twenty one or twenty two years contemporary with Jehu's reign, for Jehu reigned twenty eight years: and forty years reigned he in Jerusalem; the same number of years David and Solomon reigned: and his mother's name was Zibiah of Beersheba; a city in the tribe of Simeon, in the extreme part of the land of Canaan southward." },
      { reference: "Zechariah 7:1", text: "Near two years after the foundation of the temple was laid, Haggai 2:10 and near two years before it was finished, Ezra 6:15 when the work was going forward, and there was a great deal of reason to believe it would be completed." },
    ],
    [
      { reference: "2 Chronicles 25:1", text: "Fourteen years contemporary with Joash king of Israel, who reigned sixteen years, 2 Kings 13:10 and fifteen after him, 2 Kings 14:17, and his mother's name was Jehoaddan of Jerusalem; of whom we nowhere else read." },
      { reference: "Zechariah 8:1", text: "The phrase, \"to me\", is wanting in the Hebrew text; and is the only place it is wanting in, as the Masora observes; though undoubtedly it is to be understood; and therefore is rightly supplied, as it is by the Targum, \"with me\"." },
    ],
    [
      { reference: "2 Chronicles 26:1", text: "Called Uzziah in the next chapter, and so in the book of Chronicles; both names signifying much the same, the one \"the help of the Lord\", the other \"the strength of the Lord\"." },
      { reference: "Zechariah 9:1", text: "A prophecy, as in Proverbs 31:1 which is sometimes of things sorrowful and distressing, as the destruction of people, as in Isaiah 31:1 and sometimes of things joyful, as in Zechariah 13:1 and here it contains good news to the church of Christ, Zechariah 9:9, etc.." },
    ],
    [
      { reference: "2 Chronicles 27:1", text: "Alone, after the death of his father: and he reigned sixteen years in Jerusalem; and his reign, upon the whole, was a good reign: and his mother's name was Jerusha, the daughter of Zadok; a person well known in those times; Dr. Lightfoot thinks he was high priest." },
      { reference: "Zechariah 10:1", text: "There was the former and the latter rain, of which see Hosea 6:3. The former rain was in autumn, a little before or about seed time; the latter was in the spring, and a little before harvest, which is here referred to. So Hesiod calls those rains the autumnal and vernal rains; and between these two rains there was seldom any more." },
    ],
    [
      { reference: "2 Chronicles 29:1", text: "Now as Ahaz his father began to reign at twenty, and reigned sixteen, he must die at thirty six; so that this son of his must be born to him when at eleven years of age, for only so many years there be between twenty five and thirty six, which may seem wonderful." },
      { reference: "Zechariah 11:1", text: "By which may be meant, either the temple of Jerusalem, which was built of the cedars of Lebanon; \"the gates of which are said to open of themselves forty years before the destruction of Jerusalem, when Jochanan ben Zaccai, who lived at the same time, rebuked them, saying, O temple, temple, wherefore dost thou frighten thyself?\"" },
    ],
    [
      { reference: "2 Chronicles 30:1", text: "Sent messengers to them, not only to the subjects of his own kingdom, Judah, but to all the Israelites that dwelt in it, who were come thither for the sake of religion, and the worship of God: and wrote letters also to Ephraim and Manasseh." },
      { reference: "Zechariah 12:1", text: "And against their enemies; for the good of the church of God, for its joy, comfort, and salvation; or, \"concerning Israel\"; what shall befall them in the latter day, as the destruction of antichrist, prophesied of in the preceding chapter Zechariah 11:1; and what is hereafter said may be believed that it shall be accomplished." },
    ],
    [
      { reference: "2 Chronicles 31:1", text: "The temple cleansed, the priests and Levites sanctified, the passover and feast of unleavened bread observed, and other seven days of rejoicing kept: all Israel that were present went out to the cities of Judah, and brake the images in pieces, and cut down the groves, and threw down the high places and the altars out of all Judah and Benjamin." },
      { reference: "Zechariah 13:2", text: "In the latter day, at the time of the conversion of the Jews, when they shall turn to the Lord, and their sins shall be forgiven, and washed away in the fountain of his blood; for this refers not to the times of the Babylonish captivity, and their deliverance from that, which was now over, when idolatry ceased among that people." },
    ],
    [
      { reference: "2 Chronicles 32:1", text: "What are recorded in the preceding chapters, when matters were well settled, especially with respect to religion and temple service, and when Hezekiah was well established in the throne of his kingdom, had fought with and defeated the Philistines, and cast off the Assyrian yoke, and was in very prosperous circumstances." },
      { reference: "Zechariah 14:1", text: "Or the day when the Lord will come, both in his spiritual and personal reign; for this is not to be understood of his first coming in the flesh, at which time none of the things after mentioned happened; nor of his coming to take vengeance on the Jews; but rather of his coming to convert them." },
    ],
    [
      { reference: "2 Chronicles 33:1", text: "From hence to the end of 2 Chronicles 33:9 the same things are recorded, almost word for word, as in 2 Kings 21:1, see the notes." },
      { reference: "Malachi 1:1", text: "By which is meant the prophecy of this book, so called, not because heavy, burdensome, and distressing, either for the prophet to carry, or the people to bear; for some part of it, which respects Christ, and his forerunner, was matter of joy to the people of God." },
    ],
    [
      { reference: "2 Chronicles 34:1", text: "And must be born when his father was but sixteen, for Amon lived but twenty four years, 2 Kings 21:19, and he reigned thirty and one years in Jerusalem; and so must die at thirty nine years of age: and his mother's name was Jedidah, the daughter of Adaiah of Boscath; a city of the tribe of Judah." },
      { reference: "Malachi 2:1", text: "That despised and profaned the name of the Lord; that suffered such corrupt and illegal sacrifices to be brought and offered up: this commandment is for you: of giving glory to the name of God; of taking care of his worship; of teaching the people knowledge, and directing them in the way in which they should walk; as follows." },
    ],
    [
      { reference: "2 Chronicles 35:1", text: "Where only it was to be kept: and they killed the passover on the fourteenth day of the first month; the month Nisan, as the Targum, which was the exact time of killing the passover lamb, according to the law of Moses, Exodus 12:6, in the Vulgate Latin version of the Apocrypha in." },
      { reference: "Malachi 3:1", text: "These are the words of Christ, in answer to the question put in the last verse of the preceding chapter Malachi 2:17, \"Where is the God of judgment?\" intimating that he would quickly appear, and previous to his coming send his messenger or angel; not the angel of death to destroy the wicked, as Jarchi thinks." },
    ],
    [
      { reference: "2 Chronicles 36:1", text: "Who seems to be the same with Shallum, Jeremiah 22:11 and he reigned three months in Jerusalem; a short reign, being deposed by the king of Egypt, as after related: and his mother's name was Hamutal, the daughter of Jeremiah of Libnah; a city in the tribe of Judah, Joshua 10:29." },
      { reference: "Malachi 4:1", text: "Not the day of judgment, as Kimchi and other interpreters, both Jewish and Christian, think; but the day of Christ's coming in his kingdom and power, to take vengeance on the Jewish nation, which burned like an oven, both figuratively and literally; when the wrath of God, which is compared to fire, came upon that people to the uttermost." },
    ],
  ],
];

export default mcheyneCommentary;
