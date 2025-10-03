// script.js
// Mobile-first rework wired to original data/logic.
// Languages
const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'la', label: 'Latin' },
  { code: 'de', label: 'Deutsch' },
  { code: 'it', label: 'Italiano' }
];

// Full moods + verses + prayers + saint guidance (one quote per mood).
const moods = [
  { id:'hopeful', label:'Hopeful', verses: {
      en:[
        { text:"Be strong and take heart, all you who hope in the Lord.", ref:"Psalm 31:24" },
        { text:"May the God of hope fill you with all joy and peace as you trust in him.", ref:"Romans 15:13" },
        { text:"The Lord is good to those who wait for him, to the soul that seeks him.", ref:"Lamentations 3:25" },
        { text:"Wait for the LORD; be strong, and let your heart take courage; wait for the LORD!", ref:"Psalm 27:14" },
        { text:"For I know the plans I have for you, declares the LORD, plans to give you hope and a future.", ref:"Jeremiah 29:11" },
        { text:"The LORD is my portion, says my soul, therefore I will hope in him.", ref:"Lamentations 3:24" },
        { text:"Blessed is the man who trusts in the LORD, whose trust is the LORD.", ref:"Jeremiah 17:7" },
        { text:"Let us hold fast the confession of our hope without wavering, for he who promised is faithful.", ref:"Hebrews 10:23" }
      ],
      la:[
        { text:"Fortes estote et confortetur cor vestrum, omnes qui speratis in Domino.", ref:"Psalmus 31(30):24 (paraphrase)" },
        { text:"Deus spei autem det vobis omnem gaudium et pacem in credendo illi.", ref:"Romanos 15:13 (paraphrase)" },
        { text:"Bonus Dominus his qui exspectant eum, animæ quæ quærunt eum.", ref:"Lamentationes 3:25 (paraphrase)" },
        { text:"Exspecta Dominum, confortare cor tuum!", ref:"Psalmus 27:14 (paraphrase)" },
        { text:"Ego enim scio cogitationes quas cogito super vos, ait Dominus, cogitationes pacis... dare vobis spem et futurum.", ref:"Jeremias 29:11 (paraphrase)" },
        { text:"Pars mea Dominus, dixit anima mea; propterea exspectabo eum.", ref:"Lamentationes 3:24 (paraphrase)" },
        { text:"Benedictus vir qui confidit in Domino, et erit Dominus fiducia eius.", ref:"Jeremias 17:7 (paraphrase)" },
        { text:"Teneamus confessionem spei nostrae indeclinabilem; fidelis est enim qui promisit.", ref:"Hebraeos 10:23 (paraphrase)" }
      ],
      de:[
        { text:"Seid stark und lasst euch mutig sein, alle, die ihr auf den Herrn hofft.", ref:"Psalm 31:24 (paraphrase)" },
        { text:"Der Gott der Hoffnung erfülle euch mit aller Freude und Frieden im Glauben.", ref:"Römer 15,13 (paraphrase)" },
        { text:"Der Herr ist gut zu denen, die auf ihn hoffen, zur Seele, die ihn sucht.", ref:"Klagelieder 3,25 (paraphrase)" },
        { text:"Hoffe auf den Herrn; sei stark und dein Herz fasse Mut.", ref:"Psalm 27,14 (paraphrase)" },
        { text:"Denn ich weiß wohl, was ich für Gedanken über euch habe, spricht der Herr: Gedanken des Friedens... euch Zukunft und Hoffnung zu geben.", ref:"Jeremia 29,11 (paraphrase)" },
        { text:"Der Herr ist mein Teil, spricht meine Seele; darum will ich auf ihn hoffen.", ref:"Klagelieder 3,24 (paraphrase)" },
        { text:"Gesegnet ist der Mann, der auf den Herrn vertraut, dessen Zuversicht der Herr ist.", ref:"Jeremia 17,7 (paraphrase)" },
        { text:"Lasst uns festhalten am Bekenntnis der Hoffnung und nicht wanken; denn treu ist er, der die Verheißung gegeben hat.", ref:"Hebräer 10,23 (paraphrase)" }
      ],
      it:[
        { text:"Siate forti e rafforzate il vostro cuore, voi che sperate nel Signore.", ref:"Salmo 31:24 (paraphrase)" },
        { text:"Il Dio della speranza vi riempia di ogni gioia e pace nella fede.", ref:"Romani 15:13 (paraphrase)" },
        { text:"Il Signore è buono per quelli che sperano in lui, per l'anima che lo cerca.", ref:"Lamentazioni 3:25 (paraphrase)" },
        { text:"Aspetta il Signore; sii forte e che il tuo cuore prenda coraggio.", ref:"Salmo 27:14 (paraphrase)" },
        { text:"Io infatti conosco i pensieri che ho per voi, dice il Signore, pensieri di pace... per darvi un futuro pieno di speranza.", ref:"Geremia 29:11 (paraphrase)" },
        { text:"Il Signore è la mia parte, dice l’anima mia; perciò in lui spererò.", ref:"Lamentazioni 3:24 (paraphrase)" },
        { text:"Benedetto l’uomo che confida nel Signore e la cui fiducia è il Signore.", ref:"Geremia 17:7 (paraphrase)" },
        { text:"Manteniamo ferma la confessione della nostra speranza senza vacillare, perché fedele è colui che ha promesso.", ref:"Ebrei 10:23 (paraphrase)" }
      ]
    },
    prayers: {
      en: "Lord of hope, kindle in me a steadfast trust. When doubt presses, remind me of your promises and let hope arise anew. Amen.",
      la: "Domine spes, accende in me firmam fiduciam. Cum dubium opprimit, promissiones tuas reminiscere. Amen.",
      de: "Herr der Hoffnung, entzünde in mir beständiges Vertrauen. Wenn Zweifel drücken, erinnere mich an deine Verheißungen. Amen.",
      it: "Signore della speranza, accendi in me una fiducia incrollabile. Quando il dubbio assale, ricordami le tue promesse. Amen."
    },
    saint: {
      text: "Hope in the Lord, for He is faithful and never fails. Even in darkness, His light guides you, and His promises give strength to the weary heart.",
      author: "St. Augustine"
    }

  },
  { id:'anxious', label:'Anxious', verses: {
      en:[
        { text:"Cast all your anxiety on him because he cares for you.", ref:"1 Peter 5:7" },
        { text:"Do not be anxious about anything, but in everything by prayer present your requests to God.", ref:"Philippians 4:6" },
        { text:"When I am afraid, I put my trust in you.", ref:"Psalm 56:3" },
        { text:"Come to me, all who labor and are heavy laden, and I will give you rest.", ref:"Matthew 11:28" },
        { text:"Peace I leave with you; my peace I give to you. Let not your hearts be troubled, neither let them be afraid.", ref:"John 14:27" },
        { text:"Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me.", ref:"Psalm 23:4" },
        { text:"Fear not, for I am with you; be not dismayed, for I am your God.", ref:"Isaiah 41:10" },
        { text:"The LORD is my light and my salvation; whom shall I fear?", ref:"Psalm 27:1" }
      ],
      la:[
        { text:"Omnem sollicitudinem vestram imponentes super eum, quoniam ipsi cura est de vobis.", ref:"1 Petri 5:7 (paraphrase)" },
        { text:"Nihil solliciti simus, sed in omnibus per orationem reddite petitiones vestras Deo.", ref:"Philippenses 4:6 (paraphrase)" },
        { text:"Cum timerem, speravi in te.", ref:"Psalmus 56:3 (paraphrase)" },
        { text:"Venite ad me, omnes qui laboratis, et ego reficiam vos.", ref:"Matthaeus 11:28 (paraphrase)" },
        { text:"Pacem relinquo vobis, pacem meam do vobis. Non turbetur cor vestrum neque formidet.", ref:"Ioannes 14:27 (paraphrase)" },
        { text:"Etiamsi ambulavero in valle umbrae mortis, non timebo mala, quia tu mecum es.", ref:"Psalmus 23:4 (paraphrase)" },
        { text:"Noli timere, quia tecum sum; ne declines, quia ego Deus tuus sum.", ref:"Isaias 41:10 (paraphrase)" },
        { text:"Dominus lux mea et salus mea, quem timebo?", ref:"Psalmus 27:1 (paraphrase)" }
      ],
      de:[
        { text:"Werft alle eure Sorge auf ihn; denn er sorgt für euch.", ref:"1 Petrus 5,7 (paraphrase)" },
        { text:"Sorgt euch um nichts, sondern bringt alles im Gebet vor Gott.", ref:"Philipper 4,6 (paraphrase)" },
        { text:"Wenn ich mich fürchte, vertraue ich auf dich.", ref:"Psalm 56,3 (paraphrase)" },
        { text:"Kommt zu mir, die ihr mühselig und beladen seid; ich will euch erquicken.", ref:"Matthäus 11,28 (paraphrase)" },
        { text:"Frieden lasse ich euch, meinen Frieden gebe ich euch. Euer Herz erschrecke nicht und fürchte sich nicht.", ref:"Johannes 14,27 (paraphrase)" },
        { text:"Und ob ich schon wanderte im finsteren Tal, fürchte ich kein Unglück; denn du bist bei mir.", ref:"Psalm 23,4 (paraphrase)" },
        { text:"Fürchte dich nicht, denn ich bin mit dir; sei nicht ängstlich, denn ich bin dein Gott.", ref:"Jesaja 41,10 (paraphrase)" },
        { text:"Der Herr ist mein Licht und mein Heil; vor wem sollte ich mich fürchten?", ref:"Psalm 27,1 (paraphrase)" }
      ],
      it:[
        { text:"Gettate su di lui tutta la vostra ansietà, perché egli ha cura di voi.", ref:"1 Pietro 5:7 (paraphrase)" },
        { text:"Non angustiatevi per nulla; in ogni cosa pregate e affidate a Dio le vostre richieste.", ref:"Filippesi 4:6 (paraphrase)" },
        { text:"Quando ho paura, confido in te.", ref:"Salmo 56:3 (paraphrase)" },
        { text:"Venite a me, voi tutti che siete affaticati, e io vi darò riposo.", ref:"Matteo 11:28 (paraphrase)" },
        { text:"Vi lascio la pace, vi do la mia pace. Il vostro cuore non sia turbato e non abbia timore.", ref:"Giovanni 14:27 (paraphrase)" },
        { text:"Anche se camminassi nella valle dell'ombra della morte, non temerei alcun male, perché tu sei con me.", ref:"Salmo 23:4 (paraphrase)" },
        { text:"Non temere, perché io sono con te; non smarrirti, perché io sono il tuo Dio.", ref:"Isaia 41:10 (paraphrase)" },
        { text:"Il Signore è la mia luce e la mia salvezza; di chi avrò paura?", ref:"Salmo 27:1 (paraphrase)" }
      ]
    },
    prayers: {
      en: "Merciful Father, calm the storms in my heart. Grant me peace of mind and the grace to trust in your loving care. Amen.",
      la: "Pater misericors, quieta adhibe tempestates cordis mei. Dona mihi pacem mentis et gratiam fiduciae. Amen.",
      de: "Barmherziger Vater, beruhige die Stürme in meinem Herzen. Schenke mir Seelenfrieden und Vertrauen in Deine Fürsorge. Amen.",
      it: "Padre misericordioso, calma le tempeste del mio cuore. Donami pace e la grazia di confidare nel tuo amore. Amen."
    },
    saint: {
      text: "Do not be anxious about tomorrow, for God cares for you today. Trust in His providence, and let His peace guard your heart and mind.",
      author: "St. Francis de Sales"
    }

  },
  { id:'lonely', label:'Lonely', verses: {
      en:[
        { text:"I will never leave you nor forsake you.", ref:"Hebrews 13:5" },
        { text:"The LORD is near to the brokenhearted and saves the crushed in spirit.", ref:"Psalm 34:18" },
        { text:"Behold, I am with you always, to the end of the age.", ref:"Matthew 28:20" },
        { text:"For where two or three are gathered in my name, there am I among them.", ref:"Matthew 18:20" },
        { text:"When you pass through the waters, I will be with you; and through the rivers, they shall not overwhelm you.", ref:"Isaiah 43:2" },
        { text:"Though my father and mother forsake me, the LORD will receive me.", ref:"Psalm 27:10" },
        { text:"Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me.", ref:"Psalm 23:4" },
        { text:"God sets the lonely in families; he leads out the prisoners with singing.", ref:"Psalm 68:6" }
      ],
      la:[
        { text:"Numquam te dimittam neque te derelinquam.", ref:"Hebraeos 13:5 (paraphrase)" },
        { text:"Dominus prope est contritis corde et contritos spiritu salvos faciet.", ref:"Psalmus 34:18 (paraphrase)" },
        { text:"Ecce ego vobiscum sum omnibus diebus usque ad consummationem saeculi.", ref:"Matthaeus 28:20 (paraphrase)" },
        { text:"Ubi sunt duo vel tres congregati in nomine meo, ibi sum in medio eorum.", ref:"Matthaeus 18:20 (paraphrase)" },
        { text:"Cum transieris per aquas, ego tecum ero; et flumina non operient te.", ref:"Isaias 43:2 (paraphrase)" },
        { text:"Si pater et mater mei dereliquerint me, Dominus autem assumet me.", ref:"Psalmus 27:10 (paraphrase)" },
        { text:"Etiamsi ambulavero in valle umbrae mortis, non timebo mala, quia tu mecum es.", ref:"Psalmus 23:4 (paraphrase)" },
        { text:"Deus qui inhabitare facit solitarios in domo, educit vinctos in prosperitatem.", ref:"Psalmus 68:6 (paraphrase)" }
      ],
      de:[
        { text:"Ich will dich nicht verlassen noch von dir weichen.", ref:"Hebräer 13,5 (paraphrase)" },
        { text:"Der HERR ist nahe denen, die zerbrochenen Herzens sind, und hilft denen, die zerschlagenen Geistes sind.", ref:"Psalm 34,18 (paraphrase)" },
        { text:"Siehe, ich bin bei euch alle Tage bis an das Ende der Welt.", ref:"Matthäus 28,20 (paraphrase)" },
        { text:"Denn wo zwei oder drei versammelt sind in meinem Namen, da bin ich mitten unter ihnen.", ref:"Matthäus 18,20 (paraphrase)" },
        { text:"Wenn du durchs Wasser gehst, will ich bei dir sein; und wenn du durch Ströme gehst, sollen sie dich nicht ersäufen.", ref:"Jesaja 43,2 (paraphrase)" },
        { text:"Wenn auch Vater und Mutter mich verlassen, so nimmt doch der HERR mich auf.", ref:"Psalm 27,10 (paraphrase)" },
        { text:"Und ob ich schon wanderte im finsteren Tal, fürchte ich kein Unglück; denn du bist bei mir.", ref:"Psalm 23,4 (paraphrase)" },
        { text:"Gott bringt die Einsamen nach Hause, führt die Gefangenen heraus ins Glück.", ref:"Psalm 68,6 (paraphrase)" }
      ],
      it:[
        { text:"Non ti lascerò e non ti abbandonerò mai.", ref:"Ebrei 13:5 (paraphrase)" },
        { text:"Il Signore è vicino a quelli che hanno il cuore spezzato e salva quelli dallo spirito affranto.", ref:"Salmo 34:18 (paraphrase)" },
        { text:"Ecco, io sono con voi tutti i giorni, fino alla fine del mondo.", ref:"Matteo 28:20 (paraphrase)" },
        { text:"Perché dov'erano due o tre riuniti nel mio nome, io sono in mezzo a loro.", ref:"Matteo 18:20 (paraphrase)" },
        { text:"Quando attraverserai le acque, io sarò con te; e i fiumi non ti sommergeranno.", ref:"Isaia 43:2 (paraphrase)" },
        { text:"Se mio padre e mia madre mi abbandonano, il Signore mi accoglierà.", ref:"Salmo 27:10 (paraphrase)" },
        { text:"Anche se camminassi nella valle dell'ombra della morte, non temerei alcun male, perché tu sei con me.", ref:"Salmo 23:4 (paraphrase)" },
        { text:"Dio fa abitare i solitari in famiglie, libera i prigionieri cantando di gioia.", ref:"Salmo 68:6 (paraphrase)" }
      ]
    },
    prayers: {
      en: "Compassionate God, be my companion in solitude. Fill my loneliness with your presence and draw me into loving community. Amen.",
      la: "Deus compassio, esto mecum in solitudine. Reple solitudinem meam praesentia tua. Amen.",
      de: "Mitfühlender Gott, sei mein Begleiter in Einsamkeit. Fülle meine Einsamkeit mit deiner Nähe. Amen.",
      it: "Dio di compassione, sii il mio compagno nella solitudine. Riempila della tua presenza. Amen."
    },
    saint: {
      text: "Do not feel alone, for God is always near. In silence and solitude, His presence comforts the heart and fills the soul with divine companionship.",
      author: "St. Teresa of Calcutta"
    }

  },
  { id:'tempted', label:'Tempted', verses: {
      en:[
        { text:"No temptation has overtaken you that is not common to man. God is faithful.", ref:"1 Corinthians 10:13" },
        { text:"Watch and pray that you may not enter into temptation.", ref:"Matthew 26:41" },
        { text:"Flee youthful passions and pursue righteousness, faith, love, and peace.", ref:"2 Timothy 2:22" },
        { text:"Resist the devil, and he will flee from you.", ref:"James 4:7" },
        { text:"Your word I have hidden in my heart, that I might not sin against you.", ref:"Psalm 119:11" },
        { text:"But put on the Lord Jesus Christ, and make no provision for the flesh, to gratify its desires.", ref:"Romans 13:14" },
        { text:"Do not be overcome by evil, but overcome evil with good.", ref:"Romans 12:21" },
        { text:"The Lord knows how to rescue the godly from trials.", ref:"2 Peter 2:9" }
      ],
      la:[
        { text:"Non venit super vos tentatio nisi humana; fidelis autem Deus.", ref:"1 Corinthios 10:13 (paraphrase)" },
        { text:"Vigilate et orate ut non intretis in tentationem.", ref:"Matthaeus 26:41 (paraphrase)" },
        { text:"Fugite a cupiditatibus iuvenilibus, sectamini vero iustitiam, fidem, caritatem, pacem.", ref:"2 Timotheum 2:22 (paraphrase)" },
        { text:"Resistite diabolo, et fugiet a vobis.", ref:"Iacobus 4:7 (paraphrase)" },
        { text:"In corde meo abscondi eloquia tua, ut non peccem tibi.", ref:"Psalmus 118(119):11 (paraphrase)" },
        { text:"Induite Dominum Iesum Christum et carni ne provideatis in concupiscentiis.", ref:"Romanos 13:14 (paraphrase)" },
        { text:"Noli vinci a malo, sed vince in bono malum.", ref:"Romanos 12:21 (paraphrase)" },
        { text:"Dominus novit pios de tentatione eripere.", ref:"2 Petrus 2:9 (paraphrase)" }
      ],
      de:[
        { text:"Euch hat keine Versuchung ergriffen, die nicht menschlich ist; Gott aber ist treu.", ref:"1 Korinther 10,13 (paraphrase)" },
        { text:"Wacht und betet, damit ihr nicht in Versuchung fallt.", ref:"Matthäus 26,41 (paraphrase)" },
        { text:"Flieht vor jugendlichen Begierden und jagt der Gerechtigkeit, dem Glauben, der Liebe und dem Frieden nach.", ref:"2 Timotheus 2,22 (paraphrase)" },
        { text:"Widersteht dem Teufel, so flieht er von euch.", ref:"Jakobus 4,7 (paraphrase)" },
        { text:"Ich habe dein Wort in meinem Herzen bewahrt, damit ich nicht gegen dich sündige.", ref:"Psalm 119,11 (paraphrase)" },
        { text:"Zieht den Herrn Jesus Christus an und sorgt nicht für das Fleisch, sodass ihr Begierden erregt.", ref:"Römer 13,14 (paraphrase)" },
        { text:"Lass dich nicht vom Bösen überwinden, sondern überwinde das Böse mit Gutem.", ref:"Römer 12,21 (paraphrase)" },
        { text:"Der Herr weiß die Gottseligen aus der Versuchung zu erretten.", ref:"2 Petrus 2,9 (paraphrase)" }
      ],
      it:[
        { text:"Nessuna tentazione vi ha colti che non sia umana; Dio è fedele.", ref:"1 Corinzi 10:13 (paraphrase)" },
        { text:"Vegliate e pregate per non entrare in tentazione.", ref:"Matteo 26:41 (paraphrase)" },
        { text:"Fuggite le passioni giovanili e perseguite giustizia, fede, amore e pace.", ref:"2 Timoteo 2:22 (paraphrase)" },
        { text:"Resistete al diavolo ed egli fuggirà da voi.", ref:"Giacomo 4:7 (paraphrase)" },
        { text:"Ho custodito la tua parola nel mio cuore per non peccare contro di te.", ref:"Salmo 119:11 (paraphrase)" },
        { text:"Rivestitevi del Signore Gesù Cristo e non abbiate cura della carne per soddisfarne i desideri.", ref:"Romani 13:14 (paraphrase)" },
        { text:"Non lasciarti vincere dal male, ma vinci il male con il bene.", ref:"Romani 12:21 (paraphrase)" },
        { text:"Il Signore sa liberare i pii dalla tentazione.", ref:"2 Pietro 2:9 (paraphrase)" }
      ]
    },
    prayers: {
      en: "Lord, strengthen me against temptation. Guard my heart and give me the grace to choose what is holy. Amen.",
      la: "Domine, confirma me contra tentationem. Custodi cor meum. Amen.",
      de: "Herr, stärke mich gegen Versuchung. Bewahre mein Herz. Amen.",
      it: "Signore, rafforzami contro la tentazione. Custodisci il mio cuore. Amen."
    },
    saint: {
      text: "Do not give in to temptation, for it passes like a shadow. Keep your eyes on Christ, and let His strength guide you through every trial.",
      author: "St. Anthony of Padua"
    }

  },
  { id:'guilty', label:'Guilty', verses: {
      en:[
        { text:"If we confess our sins, he is faithful and just to forgive us our sins.", ref:"1 John 1:9" },
        { text:"Return to the Lord, for he is gracious and merciful.", ref:"Joel 2:13" },
        { text:"Blessed are the merciful, for they shall receive mercy.", ref:"Matthew 5:7" },
        { text:"Come now, let us reason together, says the LORD: though your sins are like scarlet, they shall be as white as snow.", ref:"Isaiah 1:18 (paraphrase)" },
        { text:"For I will forgive their wickedness and will remember their sins no more.", ref:"Jeremiah 31:34" },
        { text:"He heals the brokenhearted and binds up their wounds.", ref:"Psalm 147:3" },
        { text:"The LORD is compassionate and gracious, slow to anger, abounding in love.", ref:"Psalm 103:8" },
        { text:"Wash me thoroughly from my iniquity, and cleanse me from my sin.", ref:"Psalm 51:2" }
      ],
      la:[
        { text:"Si confitemur peccata nostra, fidelis est et iustus ut remittat nobis peccata.", ref:"1 Ioannis 1:9 (paraphrase)" },
        { text:"Convertimini ad Dominum, quoniam suavis et misericors est.", ref:"Joel 2:13 (paraphrase)" },
        { text:"Beati misericordes, quoniam ipsi misericordiam consequentur.", ref:"Matthaeus 5:7 (paraphrase)" },
        { text:"Venite, arguit nos Dominus: si peccata vestra sicut rubor, erunt sicut nix.", ref:"Isaiah 1:18 (paraphrase)" },
        { text:"Remittam iniquitatem eorum et peccata eorum non meminero amplius.", ref:"Jeremias 31:34 (paraphrase)" },
        { text:"Sanat contritos corde et vulnera eorum ligat.", ref:"Psalmus 147:3 (paraphrase)" },
        { text:"Misericors et clemens Dominus, tardus ad iram et multum misericordiae.", ref:"Psalmus 102(103):8 (paraphrase)" },
        { text:"Lava me ab iniquitate mea et a peccato meo munda me.", ref:"Psalmus 50(51):2 (paraphrase)" }
      ],
      de:[
        { text:"Wenn wir unsere Sünden bekennen, ist er treu und gerecht, uns zu vergeben.", ref:"1 Johannes 1,9 (paraphrase)" },
        { text:"Kehrt zum Herrn zurück, denn er ist gnädig und barmherzig.", ref:"Joel 2,13 (paraphrase)" },
        { text:"Selig die Barmherzigen; denn sie werden Barmherzigkeit erlangen.", ref:"Matthäus 5,7 (paraphrase)" },
        { text:"Kommt und lasst uns rechten, spricht der HERR: Wenn eure Sünden blutrot sind, werden sie weiß wie Schnee.", ref:"Jesaja 1,18 (paraphrase)" },
        { text:"Denn ich werde ihre Missetat vergeben und ihrer Sünden nicht mehr gedenken.", ref:"Jeremia 31,34 (paraphrase)" },
        { text:"Er heilt, die zerbrochenen Herzens sind, und verbindet ihre Wunden.", ref:"Psalm 147,3 (paraphrase)" },
        { text:"Barmherzig und gnädig ist der HERR, geduldig und von großer Güte.", ref:"Psalm 103,8 (paraphrase)" },
        { text:"Wasche mich gründlich von meiner Missetat und reinige mich von meiner Sünde.", ref:"Psalm 51,2 (paraphrase)" }
      ],
      it:[
        { text:"Se confessiamo i nostri peccati, egli è fedele e giusto da perdonarci.", ref:"1 Giovanni 1:9 (paraphrase)" },
        { text:"Tornate al Signore; egli è pieno di grazia e misericordia.", ref:"Gioele 2:13 (paraphrase)" },
        { text:"Beati i misericordiosi, perché troveranno misericordia.", ref:"Matteo 5:7 (paraphrase)" },
        { text:"Venite, discutiamo, dice il Signore: se i vostri peccati sono come il porpora, diventeranno bianchi come la neve.", ref:"Isaia 1:18 (paraphrase)" },
        { text:"Perché perdonerò la loro malvagità e non ricorderò più i loro peccati.", ref:"Geremia 31:34 (paraphrase)" },
        { text:"Egli guarisce i cuori affranti e fascia le loro ferite.", ref:"Salmo 147:3 (paraphrase)" },
        { text:"Il Signore è compassionevole e misericordioso, lento all’ira e ricco d’amore.", ref:"Salmo 103:8 (paraphrase)" },
        { text:"Lavammi profondamente dalla mia iniquità e purificami dal mio peccato.", ref:"Salmo 51:2 (paraphrase)" }
      ]
    },
    prayers: {
      en: "Heavenly Father, I confess my faults. Restore me by your mercy and lead me in your truth. Amen.",
      la: "Pater caelestis, confiteor delicta mea. Repara me. Amen.",
      de: "Himmlischer Vater, ich bekenne meine Schuld. Heile mich durch deine Barmherzigkeit. Amen.",
      it: "Padre celeste, confesso le mie colpe. Restaurami con la tua misericordia. Amen."
    },
    saint: {
      text: "Do not be crushed by guilt, for God’s mercy is greater than all our sins. Turn to Him with a humble heart, and you will find forgiveness and new life.",
      author: "St. Augustine"
    }

  },
  { id:'forgiveness', label:'Forgiveness', verses: {
      en:[
        { text:"Forgive, and you will be forgiven.", ref:"Luke 6:37" },
        { text:"Be kind to one another, tenderhearted, forgiving one another, as God in Christ forgave you.", ref:"Ephesians 4:32" },
        { text:"If your brother sins, go and tell him his fault…", ref:"Matthew 18:15 (context: reconciliation)" },
        { text:"Blessed are the merciful, for they shall obtain mercy.", ref:"Matthew 5:7" },
        { text:"Bearing with one another and, if one has a complaint against another, forgiving each other; as the Lord has forgiven you, so you also must forgive.", ref:"Colossians 3:13" },
        { text:"Forgive your neighbor’s injustice; then your sins will be pardoned.", ref:"Sirach 28:2" },
        { text:"Let all bitterness and wrath and anger and clamor and slander be put away from you, along with all malice.", ref:"Ephesians 4:31" },
        { text:"For if you forgive others their trespasses, your heavenly Father will also forgive you.", ref:"Matthew 6:14" }
      ],
      la:[
        { text:"Dimittite, et dimittetur vobis.", ref:"Lucas 6:37 (paraphrase)" },
        { text:"Sitote mutuo benignes et misericordes, dimittentes sicut Deus in Christo dimisit vobis.", ref:"Ephesians 4:32 (paraphrase)" },
        { text:"Si peccaverit frater tuus, vade et arguere eum...", ref:"Matthaeus 18:15 (paraphrase)" },
        { text:"Beati misericordes ...", ref:"Matthaeus 5:7 (paraphrase)" },
        { text:"Sustinentes invicem et si quis habet querelam adversus alterum, dimittentes invicem sicut Dominus dimisit vos, ita et vos dimittite.", ref:"Colossenses 3:13 (paraphrase)" },
        { text:"Dimitte iniustitiam proximi tui, et dimittentur peccata tua.", ref:"Sirach 28:2 (paraphrase)" },
        { text:"Omnem amaritiam et iram et indignationem et clamor et detractionem auferte, cum omni malitia.", ref:"Ephesians 4:31 (paraphrase)" },
        { text:"Si enim dimittitis hominibus peccata eorum, dimittet vobis et Pater vester caelestis.", ref:"Matthaeus 6:14 (paraphrase)" }
      ],
      de:[
        { text:"Vergibt, so wird euch vergeben.", ref:"Lukas 6,37 (paraphrase)" },
        { text:"Seid barmherzig zueinander; vergebt einander, wie auch Gott euch vergeben hat.", ref:"Epheser 4,32 (paraphrase)" },
        { text:"Wenn dein Bruder dich verletzt, geh hin und weise ihn zurecht...", ref:"Matthäus 18,15 (paraphrase)" },
        { text:"Selig die Barmherzigen; denn sie werden Barmherzigkeit erlangen.", ref:"Matthäus 5,7 (paraphrase)" },
        { text:"Ertragt einander und vergebt einander, wenn jemand Klage gegen den anderen hat; wie der Herr euch vergeben hat, so vergebt auch ihr.", ref:"Kolosser 3,13 (paraphrase)" },
        { text:"Vergib dem Nächsten seine Ungerechtigkeit, und deine Sünden werden vergeben.", ref:"Sirach 28,2 (paraphrase)" },
        { text:"Alle Bitterkeit und Zorn und Wut und Geschrei und Lästerung sollt ihr ablegen, samt aller Bosheit.", ref:"Epheser 4,31 (paraphrase)" },
        { text:"Denn wenn ihr den Menschen ihre Übertretungen vergebt, so wird euch euer himmlischer Vater auch vergeben.", ref:"Matthäus 6,14 (paraphrase)" }
      ],
      it:[
        { text:"Perdonate e vi sarà perdonato.", ref:"Luca 6:37 (paraphrase)" },
        { text:"Siate buoni gli uni verso gli altri, misericordiosi, perdonandovi come Dio vi ha perdonato in Cristo.", ref:"Efesini 4:32 (paraphrase)" },
        { text:"Se tuo fratello pecca, vai e riprendilo...", ref:"Matteo 18:15 (paraphrase)" },
        { text:"Beati i misericordiosi; perchè troveranno misericordia.", ref:"Matteo 5:7 (paraphrase)" },
        { text:"Sopportatevi a vicenda e, se qualcuno ha da ridire su un altro, perdonatevi a vicenda come il Signore vi ha perdonato.", ref:"Colossesi 3:13 (paraphrase)" },
        { text:"Perdona l’ingiustizia del tuo prossimo e ti saranno rimessi i tuoi peccati.", ref:"Siracide 28:2 (paraphrase)" },
        { text:"Toglieteli tutti l’amarezza, l’ira, la collera, le grida e le maldicenze insieme ad ogni malignità.", ref:"Efesini 4:31 (paraphrase)" },
        { text:"Perché se perdonate agli uomini le loro colpe, il Padre vostro celeste vi perdonerà anche voi.", ref:"Matteo 6:14 (paraphrase)" }
      ]
    },
    prayers: {
      en: "God of mercy, teach me to forgive as you have forgiven me. Help me to heal broken relationships through love. Amen.",
      la: "Deus misericordiae, doce me dimittere sicut tu dimisisti mihi. Amen.",
      de: "Gott der Barmherzigkeit, lehre mich zu vergeben, wie du vergibst. Amen.",
      it: "Dio di misericordia, insegnami a perdonare come Tu perdoni. Amen."
    },
    saint: {
      text: "Forgive others, not for their sake but for your own peace. In mercy, hearts are healed, and God’s love flows freely through you.",
      author: "St. John Paul II"
    }

  },
  { id:'joyful', label:'Joyful', verses: {
      en:[
        { text:"Rejoice in the Lord always; again I will say, Rejoice.", ref:"Philippians 4:4" },
        { text:"The joy of the Lord is your strength.", ref:"Nehemiah 8:10" },
        { text:"You will go out in joy and be led forth in peace.", ref:"Isaiah 55:12" },
        { text:"Serve the Lord with gladness!", ref:"Psalm 100:2" },
        { text:"Shout for joy to the Lord, all the earth.", ref:"Psalm 100:1" },
        { text:"Rejoice with those who rejoice, weep with those who weep.", ref:"Romans 12:15" },
        { text:"Sing to the Lord a new song, for he has done marvelous things.", ref:"Psalm 98:1" },
        { text:"You make known to me the path of life; in your presence there is fullness of joy.", ref:"Psalm 16:11" }
      ],
      la:[
        { text:"Gaudete in Domino semper; iterum dico: gaudete.", ref:"Philippenses 4:4 (paraphrase)" },
        { text:"Laetitia Domini fortitudo vestra est.", ref:"Nehemias 8:10 (paraphrase)" },
        { text:"Exibitis in laetitia et ducet vos pax.", ref:"Isaiah 55:12 (paraphrase)" },
        { text:"Servite Domino cum laetitia!", ref:"Psalmus 100:2 (paraphrase)" },
        { text:"Exultate Domino omnis terra.", ref:"Psalmus 100:1 (paraphrase)" },
        { text:"Gaudete cum gaudentibus, et flentibus flete.", ref:"Romanos 12:15 (paraphrase)" },
        { text:"Cantate Domino canticum novum, quia mirabilia fecit.", ref:"Psalmus 98:1 (paraphrase)" },
        { text:"Monstra mihi viam vitae; in praesentia tua plena est laetitia.", ref:"Psalmus 16:11 (paraphrase)" }
      ],
      de:[
        { text:"Freut euch im Herrn allewege; abermals will ich sagen: Freuet euch!", ref:"Philipper 4,4 (paraphrase)" },
        { text:"Die Freude des Herrn ist eure Stärke.", ref:"Nehemia 8,10 (paraphrase)" },
        { text:"Ihr werdet hinausgehen in Freude und geführt werden in Frieden.", ref:"Jesaja 55,12 (paraphrase)" },
        { text:"Dient dem Herrn mit Freude!", ref:"Psalm 100,2 (paraphrase)" },
        { text:"Jauchzt dem Herrn, alle Welt!", ref:"Psalm 100,1 (paraphrase)" },
        { text:"Freut euch mit den Fröhlichen, weint mit den Weinenden.", ref:"Römer 12,15 (paraphrase)" },
        { text:"Singt dem Herrn ein neues Lied, denn er hat Wunderbares getan.", ref:"Psalm 98,1 (paraphrase)" },
        { text:"Du zeigst mir den Weg des Lebens; in deiner Gegenwart ist Freude in Fülle.", ref:"Psalm 16,11 (paraphrase)" }
      ],
      it:[
        { text:"Rallegratevi nel Signore sempre; di nuovo dico: rallegratevi.", ref:"Filippesi 4:4 (paraphrase)" },
        { text:"La gioia del Signore è la vostra forza.", ref:"Neemia 8:10 (paraphrase)" },
        { text:"Uscirete con gioia e sarete guidati nella pace.", ref:"Isaia 55:12 (paraphrase)" },
        { text:"Servite il Signore con gioia!", ref:"Salmo 100:2 (paraphrase)" },
        { text:"Acclamate il Signore, tutta la terra!", ref:"Salmo 100:1 (paraphrase)" },
        { text:"Rallegratevi con chi si rallegra, piangete con chi piange.", ref:"Romani 12:15 (paraphrase)" },
        { text:"Cantate al Signore un canto nuovo, perché ha compiuto meraviglie.", ref:"Salmo 98:1 (paraphrase)" },
        { text:"Mi mostri il sentiero della vita; nella tua presenza c’è pienezza di gioia.", ref:"Salmo 16:11 (paraphrase)" }
      ]
    },
    prayers: {
      en: "Lord of joy, let your gladness overflow in my heart. Help me to share your light with others. Amen.",
      la: "Domine laetitiae, effunde gaudium in corde meo. Amen.",
      de: "Herr der Freude, fülle mein Herz mit Leichtigkeit und lass mich Dein Licht teilen. Amen.",
      it: "Signore della gioia, fa' che la tua letizia trabocchi nel mio cuore. Amen."
    },
    saint: {
      text: "Rejoice always, for God’s love fills every moment with hope. Let your heart sing with gratitude, and share His joy with all you meet.",
      author: "St. Teresa of Ávila"
    }

  },
  { id:'peaceful', label:'Peaceful', verses: {
      en:[
        { text:"Peace I leave with you; my peace I give to you.", ref:"John 14:27" },
        { text:"Let the peace of Christ rule in your hearts.", ref:"Colossians 3:15" },
        { text:"Great peace have those who love your law; nothing can make them stumble.", ref:"Psalm 119:165" },
        { text:"The Lord gives strength to his people; the Lord blesses his people with peace.", ref:"Psalm 29:11" },
        { text:"The LORD will give strength to his people; the LORD will bless his people with peace.", ref:"Psalm 29:11" },
        { text:"Cast all your anxieties on him, for he cares for you.", ref:"1 Peter 5:7" },
        { text:"Be still, and know that I am God.", ref:"Psalm 46:10" },
        { text:"Let not your hearts be troubled, neither let them be afraid.", ref:"John 14:1" }
      ],
      la:[
        { text:"Pacem relinquo vobis: pacem meam do vobis.", ref:"Ioannes 14:27 (paraphrase)" },
        { text:"Regnet in cordibus vestris pax Christi.", ref:"Colossenses 3:15 (paraphrase)" },
        { text:"Magna pax diligentibus legem tuam.", ref:"Psalmus 119:165 (paraphrase)" },
        { text:"Dominus dat virtutem populo suo: Dominus benedicet populo suo in pace.", ref:"Psalmus 29:11 (paraphrase)" },
        { text:"Dominus dat virtutem populo suo; Dominus benedicet populo suo in pace.", ref:"Psalmus 29:11 (paraphrase)" },
        { text:"Omnem sollicitudinem vestram imponentes super eum, quoniam ipsi cura est de vobis.", ref:"1 Petri 5:7 (paraphrase)" },
        { text:"Siste et cognosce quod ego sum Deus.", ref:"Psalmus 45(46):10 (paraphrase)" },
        { text:"Non turbetur cor vestrum neque formidet.", ref:"Ioannes 14:1 (paraphrase)" }
      ],
      de:[
        { text:"Frieden lasse ich euch, meinen Frieden gebe ich euch.", ref:"Johannes 14,27 (paraphrase)" },
        { text:"Lasst den Frieden Christi herrschen in euren Herzen.", ref:"Kolosser 3,15 (paraphrase)" },
        { text:"Großen Frieden haben, die dein Gesetz lieben.", ref:"Psalm 119,165 (paraphrase)" },
        { text:"Der Herr gibt seinem Volk Kraft und segnet es mit Frieden.", ref:"Psalm 29,11 (paraphrase)" },
        { text:"Der HERR gibt seinem Volk Kraft; der HERR segnet sein Volk mit Frieden.", ref:"Psalm 29,11 (paraphrase)" },
        { text:"Werft alle eure Sorgen auf ihn, denn er sorgt für euch.", ref:"1 Petrus 5,7 (paraphrase)" },
        { text:"Seid still und erkennt, dass ich Gott bin.", ref:"Psalm 46,10 (paraphrase)" },
        { text:"Euer Herz erschrecke nicht und fürchte sich nicht.", ref:"Johannes 14,1 (paraphrase)" }
      ],
      it:[
        { text:"La pace vi lascio; la mia pace vi do.", ref:"Giovanni 14:27 (paraphrase)" },
        { text:"La pace di Cristo regni nei vostri cuori.", ref:"Colossesi 3:15 (paraphrase)" },
        { text:"Grande pace hanno quelli che amano la tua legge.", ref:"Salmo 119:165 (paraphrase)" },
        { text:"Il Signore dà forza al suo popolo e lo benedice con la pace.", ref:"Salmo 29:11 (paraphrase)" },
        { text:"Il Signore dà forza al suo popolo; il Signore benedice il suo popolo con pace.", ref:"Salmo 29:11 (paraphrase)" },
        { text:"Gettate su di lui tutta la vostra ansietà, perché egli ha cura di voi.", ref:"1 Pietro 5:7 (paraphrase)" },
        { text:"State fermi e sappiate che io sono Dio.", ref:"Salmo 46:10 (paraphrase)" },
        { text:"Il vostro cuore non sia turbato e non temete.", ref:"Giovanni 14:1 (paraphrase)" }
      ]
    },
    prayers: {
      en: "Prince of Peace, calm my mind and make me an instrument of your peace in the world. Amen.",
      la: "Princeps pacis, reconcilia animam meam et fac me instrumentum pacis tuae. Amen.",
      de: "Fürst des Friedens, still mein Gemüt und mache mich zum Werkzeug deines Friedens. Amen.",
      it: "Principe della pace, calma la mia mente e fammi strumento della tua pace. Amen."
    },
    saint: {
      text: "Peace is not merely the absence of conflict, but the presence of God in your heart. Rest in Him, and let His calm guide every thought and action.",
      author: "St. Francis of Assisi"
    }

  },
  { id:'angry', label:'Angry', verses: {
      en:[
        { text:"Be angry and do not sin; do not let the sun go down on your anger.", ref:"Ephesians 4:26" },
        { text:"A soft answer turns away wrath, but a harsh word stirs up anger.", ref:"Proverbs 15:1" },
        { text:"Refrain from anger, and forsake wrath! Fret not yourself; it tends only to evil.", ref:"Psalm 37:8" },
        { text:"Whoever is slow to anger has great understanding, but he who has a hasty temper exalts folly.", ref:"Proverbs 14:29" },
        { text:"Do not repay anyone evil for evil, but take thought for what is noble in the sight of all.", ref:"Romans 12:17" },
        { text:"The Lord is compassionate and gracious, slow to anger and abounding in love.", ref:"Psalm 103:8" },
        { text:"A fool gives full vent to his spirit, but a wise man quietly holds it back.", ref:"Proverbs 29:11" },
        { text:"Better a patient person than a warrior, those with self-control than those who take a city.", ref:"Proverbs 16:32" }
      ],
      la:[
        { text:"Ira est, sed nolite peccare; ne occidat sol in ira vestra.", ref:"Ephesians 4:26 (paraphrase)" },
        { text:"Responsio mollis avertit iram.", ref:"Proverbs 15:1 (paraphrase)" },
        { text:"Abstine a ira et repue furor.", ref:"Psalmus 37:8 (paraphrase)" },
        { text:"Qui tardus ad iram habet magnam intelligentiam.", ref:"Proverbs 14:29 (paraphrase)" },
        { text:"Noli reddere malum pro malo, sed cogitate quid honestum sit coram omnibus.", ref:"Romanos 12:17 (paraphrase)" },
        { text:"Dominus misericors et clemens, tardus ad iram et multum misericordiae.", ref:"Psalmus 103:8 (paraphrase)" },
        { text:"Stultus effundit spiritum suum; sapiens autem retinet.", ref:"Proverbs 29:11 (paraphrase)" },
        { text:"Melior est patiens quam bellator, qui habet temperantiam quam qui capiat civitatem.", ref:"Proverbs 16:32 (paraphrase)" }
      ],
      de:[
        { text:"Seid zornig und sündigt nicht; laßt die Sonne nicht über eurem Zorn untergehen.", ref:"Epheser 4,26 (paraphrase)" },
        { text:"Eine sanfte Antwort wendet Zorn ab.", ref:"Sprüche 15,1 (paraphrase)" },
        { text:"Enthalte dich des Zorns und lass Trotz sein.", ref:"Psalm 37,8 (paraphrase)" },
        { text:"Wer langsam zum Zorn ist, hat Einsicht.", ref:"Sprüche 14,29 (paraphrase)" },
        { text:"Vergeltet niemandem Böses mit Bösem, sondern strebt nach dem Guten bei allen Menschen.", ref:"Römer 12,17 (paraphrase)" },
        { text:"Der Herr ist barmherzig und gnädig, langsam zum Zorn und reich an Gnade.", ref:"Psalm 103,8 (paraphrase)" },
        { text:"Ein Narr lässt seinen Geist frei laufen; ein Weiser hält ihn zurück.", ref:"Sprüche 29,11 (paraphrase)" },
        { text:"Besser geduldig als ein Kämpfer, wer Selbstbeherrschung hat, als wer eine Stadt einnimmt.", ref:"Sprüche 16,32 (paraphrase)" }
      ],
      it:[
        { text:"Siate adirati, e non peccate; non tramonti il sole sopra la vostra ira.", ref:"Efesini 4:26 (paraphrase)" },
        { text:"Una risposta dolce toglie la collera.", ref:"Proverbi 15:1 (paraphrase)" },
        { text:"Astenetevi dall'ira e abbandonate il furore.", ref:"Salmo 37:8 (paraphrase)" },
        { text:"Chi è lento all'ira ha grande intelligenza.", ref:"Proverbi 14:29 (paraphrase)" },
        { text:"Non rendete a nessuno male per male, ma cercate ciò che è onesto agli occhi di tutti.", ref:"Romani 12:17 (paraphrase)" },
        { text:"Il Signore è compassionevole e misericordioso, lento all’ira e ricco d’amore.", ref:"Salmo 103:8 (paraphrase)" },
        { text:"Lo stolto lascia sfogare il suo spirito; il saggio lo trattiene.", ref:"Proverbi 29:11 (paraphrase)" },
        { text:"Meglio essere paziente che un guerriero, chi ha autocontrollo più di chi conquista una città.", ref:"Proverbi 16:32 (paraphrase)" }
      ]
    },
    prayers: {
      en: "O God, curb my anger and help me forgive. Give me patience and a gentle tongue. Amen.",
      la: "Deus, tempera iram meam; dona patientiam. Amen.",
      de: "Gott, zähme meinen Zorn und gib mir Geduld. Amen.",
      it: "Dio, doma la mia ira e donami pazienza. Amen."
    },
    saint: {
      text: "Be slow to anger, for it clouds the soul and wounds others. Let patience guide you, and remember that mercy is stronger than wrath.",
      author: "St. John Chrysostom"
    }

  },
  { id:'temptation-lust', label:'Lustful', verses: {
      en:[
        { text:"Everyone who looks at a woman with lustful intent has already committed adultery with her in his heart.", ref:"Matthew 5:28" },
        { text:"Flee from sexual immorality. Every other sin a person commits is outside the body, but the sexually immoral person sins against his own body.", ref:"1 Corinthians 6:18" },
        { text:"I have made a covenant with my eyes; how then could I gaze at a virgin?", ref:"Job 31:1" },
        { text:"Keep your heart with all vigilance, for from it flow the springs of life.", ref:"Proverbs 4:23" },
        { text:"Blessed are the pure in heart, for they shall see God.", ref:"Matthew 5:8" },
        { text:"Flee youthful passions and pursue righteousness, faith, love, and peace.", ref:"2 Timothy 2:22" },
        { text:"I will set nothing wicked before my eyes; I hate the work of those who fall away.", ref:"Psalm 101:3" },
        { text:"Do not be deceived: neither the sexually immoral, nor idolaters… will inherit the kingdom of God.", ref:"1 Corinthians 6:9-10" }
      ],
      la:[
        { text:"Quicumque aspicit ad mulierem cum concupiscentia, jam adulteravit in corde suo.", ref:"Matthaeus 5:28 (paraphrase)" },
        { text:"Fugite fornicationem.", ref:"1 Corinthios 6:18 (paraphrase)" },
        { text:"Covenio feci cum oculis meis.", ref:"Job 31:1 (paraphrase)" },
        { text:"Custodi cor tuum omni vigilantia.", ref:"Proverbs 4:23 (paraphrase)" },
        { text:"Beati mundo corde, quoniam ipsi Deum videbunt.", ref:"Matthaeus 5:8 (paraphrase)" },
        { text:"Fugite a cupiditatibus iuvenilibus et inquiro iustitiam, fidem, caritatem et pacem.", ref:"2 Timotheum 2:22 (paraphrase)" },
        { text:"Nihil iniquum ante oculos meos ponam; abominor opera lapsorum.", ref:"Psalmus 101:3 (paraphrase)" },
        { text:"Nolite decipi: neque fornicator, neque idololatr... regnum Dei hereditabit.", ref:"1 Corinthios 6:9-10 (paraphrase)" }
      ],
      de:[
        { text:"Wer eine Frau mit Begierde ansieht, hat in seinem Herzen schon Ehebruch begangen.", ref:"Matthäus 5,28 (paraphrase)" },
        { text:"Flieht der Unzucht.", ref:"1 Korinther 6,18 (paraphrase)" },
        { text:"Ich habe einen Bund mit meinen Augen gemacht; wie könnte ich dann auf eine Jungfrau starren?", ref:"Hiob 31,1 (paraphrase)" },
        { text:"Behüte dein Herz mit allem Fleiß.", ref:"Sprüche 4,23 (paraphrase)" },
        { text:"Selig sind die reinen Herzens, denn sie werden Gott schauen.", ref:"Matthäus 5,8 (paraphrase)" },
        { text:"Flieht die jugendlichen Begierden und jagt der Gerechtigkeit, dem Glauben, der Liebe und dem Frieden nach.", ref:"2 Timotheus 2,22 (paraphrase)" },
        { text:"Ich setze nichts Ungerechtes vor meine Augen; ich hasse die Werke der Abtrünnigen.", ref:"Psalm 101,3 (paraphrase)" },
        { text:"Lasst euch nicht täuschen: Weder Unzüchtige noch Götzendiener… werden das Reich Gottes erben.", ref:"1 Korinther 6,9-10 (paraphrase)" }
      ],
      it:[
        { text:"Chiunque guarda una donna con desiderio, ha già commesso adulterio nel suo cuore.", ref:"Matteo 5:28 (paraphrase)" },
        { text:"Fuggite la fornicazione.", ref:"1 Corinzi 6:18 (paraphrase)" },
        { text:"Ho fatto un patto con i miei occhi.", ref:"Giobbe 31:1 (paraphrase)" },
        { text:"Custodisci il tuo cuore con ogni cura.", ref:"Proverbi 4:23 (paraphrase)" },
        { text:"Beati i puri di cuore, perché vedranno Dio.", ref:"Matteo 5:8 (paraphrase)" },
        { text:"Fuggite le passioni giovanili e perseguite giustizia, fede, amore e pace.", ref:"2 Timoteo 2:22 (paraphrase)" },
        { text:"Non porrò nulla di iniquo davanti ai miei occhi; detesto le opere di chi cade.", ref:"Salmo 101:3 (paraphrase)" },
        { text:"Non vi ingannate: né i fornicatori, né gli idolatri… erediteranno il regno di Dio.", ref:"1 Corinzi 6:9-10 (paraphrase)" }
      ]
    },
    prayers: {
      en: "Lord, guard my eyes and heart. Help me to honor others and live in purity by your grace. Amen.",
      la: "Domine, custodi oculos et cor meum. Dona mihi puritatem. Amen.",
      de: "Herr, behüte meine Augen und mein Herz. Schenke Reinheit. Amen.",
      it: "Signore, custodisci i miei occhi e il mio cuore. Donami purezza. Amen."
    },
    saint: {
      text: "Keep your heart pure, for desires can lead us astray. Guard your thoughts and turn to God, who alone satisfies the deepest longings of the soul.",
      author: "St. Francis de Sales"
    }

  },
  { id:'tired', label:'Tired', verses: {
      en:[
        { text:"Come to me, all who labor and are heavy laden, and I will give you rest.", ref:"Matthew 11:28" },
        { text:"He gives power to the faint, and to him who has no might he increases strength.", ref:"Isaiah 40:29" },
        { text:"Those who wait for the Lord shall renew their strength; they shall mount up with wings like eagles.", ref:"Isaiah 40:31" },
        { text:"My soul finds rest in God alone; my salvation comes from him.", ref:"Psalm 62:1 (paraphrase)" },
        { text:"Come near to God and he will come near to you.", ref:"James 4:8" },
        { text:"Even youths shall faint and be weary, and young men shall fall exhausted; but those who wait for the Lord shall renew their strength.", ref:"Isaiah 40:30-31" },
        { text:"The Lord is my shepherd; I shall not want. He makes me lie down in green pastures.", ref:"Psalm 23:1-2" },
        { text:"Cast your burden on the LORD, and he will sustain you.", ref:"Psalm 55:22" }
      ],
      la:[
        { text:"Venite ad me omnes qui laboratis et onerati estis, et ego reficiam vos.", ref:"Matthaeus 11:28 (paraphrase)" },
        { text:"Dat robur infirmitatibus.", ref:"Isaiah 40:29 (paraphrase)" },
        { text:"Qui sperant in Domino renovabunt vires.", ref:"Isaiah 40:31 (paraphrase)" },
        { text:"Anima mea requiescit in Deo.", ref:"Psalmus 62:1 (paraphrase)" },
        { text:"Accedite ad Deum, et accedet ad vos.", ref:"Iacobus 4:8 (paraphrase)" },
        { text:"Etiam iuvenes deficiunt et laborant; sed qui sperant in Domino renovabunt vires.", ref:"Isaiah 40:30-31 (paraphrase)" },
        { text:"Dominus pascit me, nihil mihi deerit; in pascuis virentibus collocat me.", ref:"Psalmus 23:1-2 (paraphrase)" },
        { text:"Impone Domino onus tuum, et sustentabit te.", ref:"Psalmus 55:22 (paraphrase)" }
      ],
      de:[
        { text:"Kommt zu mir, die ihr mühselig und beladen seid; ich will euch erquicken.", ref:"Matthäus 11,28 (paraphrase)" },
        { text:"Er stärkt den Müden und macht den Unvermögenden kräftig.", ref:"Jesaja 40,29 (paraphrase)" },
        { text:"Die auf den Herrn hoffen, bekommen neue Kraft.", ref:"Jesaja 40,31 (paraphrase)" },
        { text:"Meine Seele findet Ruhe bei Gott allein.", ref:"Psalm 62,1 (paraphrase)" },
        { text:"Naht euch zu Gott, so naht er sich zu euch.", ref:"Jakobus 4,8 (paraphrase)" },
        { text:"Auch die Jünglinge werden müde und erschöpft, aber wer auf den Herrn hofft, bekommt neue Kraft.", ref:"Jesaja 40,30-31 (paraphrase)" },
        { text:"Der Herr ist mein Hirte; mir wird nichts mangeln. Er lässt mich lagern auf grünen Auen.", ref:"Psalm 23,1-2 (paraphrase)" },
        { text:"Wirf deine Last auf den HERRN, er wird dich tragen.", ref:"Psalm 55,22 (paraphrase)" }
      ],
      it:[
        { text:"Venite a me, voi tutti che siete affaticati, e io vi darò riposo.", ref:"Matteo 11:28 (paraphrase)" },
        { text:"Egli dà vigore agli stanchi.", ref:"Isaia 40:29 (paraphrase)" },
        { text:"Quelli che sperano nel Signore rinnovano le forze.", ref:"Isaia 40:31 (paraphrase)" },
        { text:"La mia anima riposa in Dio solo.", ref:"Salmo 62:1 (paraphrase)" },
        { text:"Avvicinatevi a Dio ed Egli si avvicinerà a voi.", ref:"Giacomo 4:8 (paraphrase)" },
        { text:"Perfino i giovani si stancano e si affaticano; ma chi spera nel Signore rinnova le proprie forze.", ref:"Isaia 40:30-31 (paraphrase)" },
        { text:"Il Signore è il mio pastore: nulla mi manca; mi fa riposare in pascoli verdi.", ref:"Salmo 23:1-2 (paraphrase)" },
        { text:"Getta sul Signore il tuo peso, ed Egli ti sosterrà.", ref:"Salmo 55:22 (paraphrase)" }
      ]
    },
    prayers: {
      en: "Gentle Savior, renew my strength. Hold me close when I am weary and refresh my spirit. Amen.",
      la: "Salvator lenis, renova vires meas. Repleri spiritum meum. Amen.",
      de: "Sanfter Retter, erneuere meine Kraft. Erquicke meinen Geist. Amen.",
      it: "Salvatore mite, rinnova le mie forze. Rinfresca il mio spirito. Amen."
    },
    saint: {
      text: "Come to me, all who labor and are heavy laden, and I will give you rest. Let your soul be still, for God’s love renews even the most weary heart.",
      author: "St. Augustine"
    }

  },
  { id:'encouraged', label:'Encouraged', verses: {
      en:[
        { text:"Be strong and courageous. Do not be frightened, and do not be dismayed, for the Lord your God is with you.", ref:"Joshua 1:9" },
        { text:"I can do all things through him who strengthens me.", ref:"Philippians 4:13" },
        { text:"The Lord is my strength and my shield; in him my heart trusts.", ref:"Psalm 28:7" },
        { text:"The LORD himself goes before you and will be with you; he will not fail you or forsake you.", ref:"Deuteronomy 31:8" },
        { text:"Wait for the Lord; be strong, and let your heart take courage.", ref:"Psalm 27:14" },
        { text:"Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.", ref:"Joshua 1:9 (expanded)" },
        { text:"The LORD is my light and my salvation; whom shall I fear?", ref:"Psalm 27:1" },
        { text:"Cast all your anxiety on him because he cares for you.", ref:"1 Peter 5:7" }
      ],
      la:[
        { text:"Fortes esto et confortare; ne timeas.", ref:"Ioshua 1:9 (paraphrase)" },
        { text:"Omnia possum in eo qui me confortat.", ref:"Philippenses 4:13 (paraphrase)" },
        { text:"Dominus fortitudo mea et scutum meum.", ref:"Psalmus 28:7 (paraphrase)" },
        { text:"Dominus ipse praecedet vos et erit vobiscum.", ref:"Deuteronomium 31:8 (paraphrase)" },
        { text:"Exspecta Dominum, confortare cor tuum!", ref:"Psalmus 27:14 (paraphrase)" },
        { text:"Nonne praecipui tibi? Fortes esto et confortare; ne timeas; Dominus Deus tuus tecum est ubiquid ambulabis.", ref:"Ioshua 1:9 (expanded paraphrase)" },
        { text:"Dominus lux mea et salus mea; quem timebo?", ref:"Psalmus 27:1 (paraphrase)" },
        { text:"Omnem sollicitudinem vestram imponentes super eum, quoniam cura est de vobis.", ref:"1 Petri 5:7 (paraphrase)" }
      ],
      de:[
        { text:"Sei getrost und unverzagt; fürchte dich nicht.", ref:"Josua 1,9 (paraphrase)" },
        { text:"Ich vermag alles durch den, der mich stärkt.", ref:"Philipper 4,13 (paraphrase)" },
        { text:"Der Herr ist meine Kraft und mein Schild.", ref:"Psalm 28,7 (paraphrase)" },
        { text:"Der HERR geht vor dir her und ist mit dir.", ref:"5 Mose 31,8 (paraphrase)" },
        { text:"Hoffe auf den Herrn; sei stark und dein Herz fasse Mut.", ref:"Psalm 27,14 (paraphrase)" },
        { text:"Habe ich dir nicht geboten? Sei stark und mutig; fürchte dich nicht, sei nicht verzagt; der Herr, dein Gott, ist mit dir, wohin du gehst.", ref:"Josua 1,9 (expanded paraphrase)" },
        { text:"Der Herr ist mein Licht und mein Heil; vor wem sollte ich mich fürchten?", ref:"Psalm 27,1 (paraphrase)" },
        { text:"Alle eure Sorge werft auf ihn; denn er sorgt für euch.", ref:"1 Petrus 5,7 (paraphrase)" }
      ],
      it:[
        { text:"Sii forte e coraggioso. Non temere, poiché il Signore è con te.", ref:"Giosuè 1:9 (paraphrase)" },
        { text:"Posso ogni cosa in colui che mi fortifica.", ref:"Filippesi 4:13 (paraphrase)" },
        { text:"Il Signore è la mia forza e il mio scudo.", ref:"Salmo 28:7 (paraphrase)" },
        { text:"Il Signore stesso marcerà davanti a te e sarà con te.", ref:"Deuteronomio 31:8 (paraphrase)" },
        { text:"Aspetta il Signore; sii forte e che il tuo cuore prenda coraggio.", ref:"Salmo 27:14 (paraphrase)" },
        { text:"Non ti ho forse comandato? Sii forte e coraggioso; non temere e non scoraggiarti; il Signore tuo Dio sarà con te ovunque andrai.", ref:"Giosuè 1:9 (expanded paraphrase)" },
        { text:"Il Signore è la mia luce e la mia salvezza; di chi avrò paura?", ref:"Salmo 27:1 (paraphrase)" },
        { text:"Gettate su di lui tutta la vostra ansietà, perché egli ha cura di voi.", ref:"1 Pietro 5:7 (paraphrase)" }
      ]
    },
    prayers: {
      en: "God of strength, uphold me. Give me courage to act in faith and hope. Amen.",
      la: "Deus fortitudinis, sustine me. Dona mihi cor et fiduciam. Amen.",
      de: "Gott der Kraft, stärke mich und schenke Mut. Amen.",
      it: "Dio della forza, sostienimi e donami coraggio. Amen."
    },
    saint: {
      text: "Take courage and go forward, for if God is with you, who can be against you? Lift your heart and trust, for grace is always stronger than fear.",
      author: "St. Francis de Sales"
    }

  },
  { id:'faithful', label:'Faithful', verses: {
      en:[
        { text:"Let us hold fast the confession of our hope without wavering, for he who promised is faithful.", ref:"Hebrews 10:23" },
        { text:"Faith is the assurance of things hoped for, the conviction of things not seen.", ref:"Hebrews 11:1" },
        { text:"Trust in the LORD with all your heart, and do not lean on your own understanding.", ref:"Proverbs 3:5" },
        { text:"Your faith has saved you; go in peace.", ref:"Luke 7:50 (paraphrase)" },
        { text:"Know therefore that the Lord your God is God; he is the faithful God, keeping covenant and steadfast love.", ref:"Deuteronomy 7:9" },
        { text:"The steadfast love of the LORD never ceases; his mercies never come to an end.", ref:"Lamentations 3:22" },
        { text:"Blessed is the man who remains steadfast under trial, for when he has stood the test he will receive the crown of life.", ref:"James 1:12" },
        { text:"The Lord is faithful, and he will strengthen you and guard you from the evil one.", ref:"2 Thessalonians 3:3" }
      ],
      la:[
        { text:"Firmiter teneamus professionem spei nostrae.", ref:"Hebraeos 10:23 (paraphrase)" },
        { text:"Fides est substantia sperandarum rerum.", ref:"Hebraeos 11:1 (paraphrase)" },
        { text:"Confide in Domino ex toto corde tuo.", ref:"Proverbs 3:5 (paraphrase)" },
        { text:"Fides tua te salvavit; vade in pace.", ref:"Lucas 7:50 (paraphrase)" },
        { text:"Scito Dominum Deum tuum esse Deum; Deus fidelis est, custodiens foedus et misericordiam.", ref:"Deuteronomium 7:9 (paraphrase)" },
        { text:"Misericordiae Domini non deficiunt; novae sunt in omni mane.", ref:"Lamentationes 3:22 (paraphrase)" },
        { text:"Beatus vir qui sustinet tentationem; accipiet coronam vitae.", ref:"Iacobus 1:12 (paraphrase)" },
        { text:"Dominus fidelis est; confirmabit vos et custodiat a malo.", ref:"2 Thessalonicenses 3:3 (paraphrase)" }
      ],
      de:[
        { text:"Lasst uns festhalten am Bekenntnis der Hoffnung ohne Wanken.", ref:"Hebräer 10,23 (paraphrase)" },
        { text:"Glaube ist Gewissheit dessen, was man hofft.", ref:"Hebräer 11,1 (paraphrase)" },
        { text:"Vertraue von ganzem Herzen auf den Herrn.", ref:"Sprüche 3,5 (paraphrase)" },
        { text:"Dein Glaube hat dich gerettet; geh in Frieden.", ref:"Lukas 7,50 (paraphrase)" },
        { text:"Erkenne, dass der Herr, dein Gott, Gott ist; er ist treu, bewahrt den Bund und die Liebe.", ref:"5 Mose 7,9 (paraphrase)" },
        { text:"Die Güte des Herrn hört niemals auf; seine Barmherzigkeit endet nie.", ref:"Klagelieder 3,22 (paraphrase)" },
        { text:"Selig ist der Mensch, der in der Versuchung standhaft bleibt; er wird die Krone des Lebens erhalten.", ref:"Jakobus 1,12 (paraphrase)" },
        { text:"Der Herr ist treu und wird euch stärken und vor dem Bösen behüten.", ref:"2 Thessalonicher 3,3 (paraphrase)" }
      ],
      it:[
        { text:"Manteniamo salda la professione della nostra speranza senza vacillare.", ref:"Ebrei 10:23 (paraphrase)" },
        { text:"La fede è la sostanza delle cose sperate.", ref:"Ebrei 11:1 (paraphrase)" },
        { text:"Confida nel Signore con tutto il cuore.", ref:"Proverbi 3:5 (paraphrase)" },
        { text:"La tua fede ti ha salvato; va' in pace.", ref:"Luca 7:50 (paraphrase)" },
        { text:"Sappi dunque che il Signore tuo Dio è Dio; Egli è fedele, custodisce il patto e l’amore costante.", ref:"Deuteronomio 7:9 (paraphrase)" },
        { text:"La bontà del Signore non cessa mai; la sua misericordia non ha fine.", ref:"Lamentazioni 3:22 (paraphrase)" },
        { text:"Beato l’uomo che persevera nella prova; riceverà la corona della vita.", ref:"Giacomo 1:12 (paraphrase)" },
        { text:"Il Signore è fedele; Egli vi fortificherà e vi proteggerà dal maligno.", ref:"2 Tessalonicesi 3:3 (paraphrase)" }
      ]
    },
    prayers: {
      en: "Faithful God, deepen my faith and keep me steadfast in your promises. Help me trust when I cannot see. Amen.",
      la: "Deus fidelis, auge fidem meam. Amen.",
      de: "Treuerr Gott, vertiefe meinen Glauben und halte mich standhaft. Amen.",
      it: "Dio fedele, approfondisci la mia fede e rendimi saldo nelle tue promesse. Amen."
    },
    saint: {
      text: "Faith is to believe what you do not yet see; the reward of this faith is to see what you have believed. Hold firm, even when the path feels dark.",
      author: "St. Augustine"
    }

  },
  { id:'curious', label:'Curious', verses: {
      en:[
        { text:"Ask, and it will be given to you; seek, and you will find.", ref:"Matthew 7:7" },
        { text:"If any of you lacks wisdom, let him ask God, who gives generously to all without reproach.", ref:"James 1:5" },
        { text:"The unfolding of your words gives light; it imparts understanding to the simple.", ref:"Psalm 119:130" },
        { text:"Blessed are those who hunger and thirst for righteousness, for they shall be satisfied.", ref:"Matthew 5:6" },
        { text:"Your word is a lamp to my feet and a light to my path.", ref:"Psalm 119:105" },
        { text:"Call to me and I will answer you, and will tell you great and hidden things that you have not known.", ref:"Jeremiah 33:3" },
        { text:"Teach me your way, O LORD, that I may walk in your truth.", ref:"Psalm 86:11" },
        { text:"The heart of the discerning acquires knowledge, for the ears of the wise seek it out.", ref:"Proverbs 18:15" }
      ],
      la:[
        { text:"Pete et dabitur tibi; quaere et invenies.", ref:"Matthaeus 7:7 (paraphrase)" },
        { text:"Si quis indiget sapientia, petat a Deo.", ref:"Iacobus 1:5 (paraphrase)" },
        { text:"Apertiones verborum tuorum illuminant.", ref:"Psalmus 119:130 (paraphrase)" },
        { text:"Beati qui esuriunt et sitiunt iustitiam.", ref:"Matthaeus 5:6 (paraphrase)" },
        { text:"Verbum tuum lampas pedibus meis et lumen semitis meis.", ref:"Psalmus 119:105 (paraphrase)" },
        { text:"Voca ad me et respondebo tibi, ostendamque tibi res magnas et absconditas quas nesciebas.", ref:"Jeremias 33:3 (paraphrase)" },
        { text:"Doce me vias tuas, Domine, ut ambulem in veritate tua.", ref:"Psalmus 86:11 (paraphrase)" },
        { text:"Cor prudentium accipit scientiam; aures sapientium quaerunt eam.", ref:"Proverbs 18:15 (paraphrase)" }
      ],
      de:[
        { text:"Bittet, so wird euch gegeben; suchet, so werdet ihr finden.", ref:"Matthäus 7,7 (paraphrase)" },
        { text:"Wenn jemand Weisheit mangelt, so bitte er Gott.", ref:"Jakobus 1,5 (paraphrase)" },
        { text:"Die Eröffnung deiner Worte gibt Licht.", ref:"Psalm 119,130 (paraphrase)" },
        { text:"Selig, die da hungert und dürstet nach Gerechtigkeit.", ref:"Matthäus 5,6 (paraphrase)" },
        { text:"Dein Wort ist eine Leuchte für meine Füße und ein Licht auf meinem Weg.", ref:"Psalm 119,105 (paraphrase)" },
        { text:"Rufe zu mir, so will ich dir antworten und dir Großes und Verborgendes zeigen.", ref:"Jeremia 33,3 (paraphrase)" },
        { text:"Lehre mich, Herr, deinen Weg, damit ich in deiner Wahrheit wandeln kann.", ref:"Psalm 86,11 (paraphrase)" },
        { text:"Das Herz der Verständigen erwirbt Wissen; die Ohren der Weisen suchen es.", ref:"Sprüche 18,15 (paraphrase)" }
      ],
      it:[
        { text:"Chiedete e vi sarà dato; cercate e troverete.", ref:"Matteo 7:7 (paraphrase)" },
        { text:"Se qualcuno manca di sapienza, chieda a Dio.", ref:"Giacomo 1:5 (paraphrase)" },
        { text:"L'aprirsi delle tue parole dà luce.", ref:"Salmo 119:130 (paraphrase)" },
        { text:"Beati quelli che hanno fame e sete di giustizia.", ref:"Matteo 5:6 (paraphrase)" },
        { text:"La tua parola è una lampada ai miei piedi e una luce sul mio cammino.", ref:"Salmo 119:105 (paraphrase)" },
        { text:"Chiama a me e io ti risponderò e ti mostrerò cose grandi e nascoste che non conoscevi.", ref:"Geremia 33:3 (paraphrase)" },
        { text:"Insegnami, Signore, le tue vie, affinché io cammini nella tua verità.", ref:"Salmo 86:11 (paraphrase)" },
        { text:"Il cuore dei saggi acquista conoscenza; le orecchie degli intelligenti la cercano.", ref:"Proverbi 18:15 (paraphrase)" }
      ]
    },
    prayers: {
      en: "Wise God, satisfy my curiosity with your truth. Guide my searching heart to deeper knowledge of you. Amen.",
      la: "Deus sapiens, satiat inquisitio mea veritate tua. Amen.",
      de: "Weiser Gott, erfülle meine Neugier mit deiner Wahrheit. Amen.",
      it: "Dio sapiente, soddisfa la mia curiosità con la tua verità. Amen."
    },
    saint: {
      text: "Be not content with little knowledge of God, but let your soul hunger to understand His mysteries. True curiosity finds its rest when it seeks the light of Christ.",
      author: "St. Augustine"
    }

  },
  { id:'sorrowful', label:'Sorrowful', verses: {
      en:[
        { text:"Blessed are those who mourn, for they shall be comforted.", ref:"Matthew 5:4" },
        { text:"He heals the brokenhearted and binds up their wounds.", ref:"Psalm 147:3" },
        { text:"God is our refuge and strength, a very present help in trouble.", ref:"Psalm 46:1" },
        { text:"The Lord is close to the brokenhearted and saves those who are crushed in spirit.", ref:"Psalm 34:18" },
        { text:"Cast your burden on the LORD, and he will sustain you.", ref:"Psalm 55:22" },
        { text:"Come to me, all who labor and are heavy laden, and I will give you rest.", ref:"Matthew 11:28" },
        { text:"The LORD is my shepherd; I shall not want.", ref:"Psalm 23:1" },
        { text:"Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me.", ref:"Psalm 23:4" }
      ],
      la:[
        { text:"Beati qui lugent, quoniam ipsi consolabuntur.", ref:"Matthaeus 5:4 (paraphrase)" },
        { text:"Sanat contritos corde et vulnera eorum ligat.", ref:"Psalmus 147:3 (paraphrase)" },
        { text:"Deus nobis refugium et fortitudo, auxilium idoneum in tribulatione.", ref:"Psalmus 46:1 (paraphrase)" },
        { text:"Dominus prope est contritis corde.", ref:"Psalmus 34:18 (paraphrase)" },
        { text:"Imponite Domino curam vestram, et ipse vos sustentabit.", ref:"Psalmus 55:22 (paraphrase)" },
        { text:"Venite ad me omnes qui laboratis et onerati estis, et ego reficiam vos.", ref:"Matthaeus 11:28 (paraphrase)" },
        { text:"Dominus pastor meus est; nihil mihi deerit.", ref:"Psalmus 23:1 (paraphrase)" },
        { text:"Etiamsi ambulavero in valle umbrae mortis, non timebo malum; tu mecum es.", ref:"Psalmus 23:4 (paraphrase)" }
      ],
      de:[
        { text:"Selig sind, die da traurig sind; denn sie sollen getröstet werden.", ref:"Matthäus 5,4 (paraphrase)" },
        { text:"Er heiligt die Gebrochenen im Herzen und verbindet ihre Wunden.", ref:"Psalm 147,3 (paraphrase)" },
        { text:"Gott ist unsre Zuflucht und Stärke, eine Hilfe in den größten Nöten.", ref:"Psalm 46,1 (paraphrase)" },
        { text:"Der HERR ist nahe denen, die zerbrochenen Herzens sind.", ref:"Psalm 34,18 (paraphrase)" },
        { text:"Wirf deine Last auf den HERRN, so wird er dich erhalten.", ref:"Psalm 55,22 (paraphrase)" },
        { text:"Kommt zu mir, alle, die ihr mühselig und beladen seid; ich will euch erquicken.", ref:"Matthäus 11,28 (paraphrase)" },
        { text:"Der HERR ist mein Hirte; mir wird nichts mangeln.", ref:"Psalm 23,1 (paraphrase)" },
        { text:"Auch wenn ich wandere im Tal des Todesschattens, fürchte ich kein Unglück; du bist bei mir.", ref:"Psalm 23,4 (paraphrase)" }
      ],
      it:[
        { text:"Beati quelli che piangono, perché saranno consolati.", ref:"Matteo 5:4 (paraphrase)" },
        { text:"Egli guarisce i cuori spezzati e fascia le loro ferite.", ref:"Salmo 147:3 (paraphrase)" },
        { text:"Dio è il nostro rifugio e la nostra forza, aiuto sempre pronto nelle difficoltà.", ref:"Salmo 46:1 (paraphrase)" },
        { text:"Il Signore è vicino a chi ha il cuore spezzato.", ref:"Salmo 34:18 (paraphrase)" },
        { text:"Getta il tuo peso sul Signore ed egli ti sosterrà.", ref:"Salmo 55:22 (paraphrase)" },
        { text:"Venite a me, voi tutti che siete affaticati, e io vi darò riposo.", ref:"Matteo 11:28 (paraphrase)" },
        { text:"Il Signore è il mio pastore; nulla mi manca.", ref:"Salmo 23:1 (paraphrase)" },
        { text:"Anche se cammino nella valle dell’ombra della morte, non temerò alcun male; tu sei con me.", ref:"Salmo 23:4 (paraphrase)" }
      ]
    },
    prayers: {
      en: "Comforter God, draw near to my sorrow. Heal my wounds and lift my eyes to your hope. Amen.",
      la: "Paraclite, accede ad lacrimas meas; sana vulnera mea. Amen.",
      de: "Tröster Gottes, komme meiner Traurigkeit nahe. Heile meine Wunden. Amen.",
      it: "Dio consolatore, avvicinati al mio dolore. Guarisci le mie ferite. Amen."
    },
    saint: {
      text: "Do not lose heart in the sufferings you endure; the cross is the ladder to Heaven. In sorrow, cling more tightly to Christ, for He transforms pain into eternal joy.",
      author: "St. John Chrysostom"
    }

  },
  { id:'grateful', label:'Grateful', verses: {
      en:[
        { text:"Give thanks in all circumstances; for this is the will of God in Christ Jesus for you.", ref:"1 Thessalonians 5:18" },
        { text:"Oh give thanks to the Lord, for he is good; for his steadfast love endures forever.", ref:"Psalm 107:1" },
        { text:"Enter his gates with thanksgiving, and his courts with praise!", ref:"Psalm 100:4" },
        { text:"Thanks be to God for his indescribable gift!", ref:"2 Corinthians 9:15" },
        { text:"I will give thanks to the Lord with my whole heart; I will recount all your wonderful deeds.", ref:"Psalm 9:1" },
        { text:"Sing to the Lord with thanksgiving; make melody to our God on the lyre!", ref:"Psalm 147:7" },
        { text:"Offer to God a sacrifice of thanksgiving, and perform your vows to the Most High.", ref:"Psalm 50:14" },
        { text:"Bless the Lord, O my soul, and forget not all his benefits.", ref:"Psalm 103:2" }
      ],
      la:[
        { text:"Grati agite in omnibus; haec est voluntas Dei in Christo.", ref:"1 Thessalonicenses 5:18 (paraphrase)" },
        { text:"Confitemini Domino, quoniam bonus est; misericordia eius in aeternum.", ref:"Psalmus 107:1 (paraphrase)" },
        { text:"Intrate in portas ejus cum gratia et in atria ejus cum hymnis!", ref:"Psalmus 100:4 (paraphrase)" },
        { text:"Gratiam Deo pro dono ineffabili!", ref:"2 Corinthios 9:15 (paraphrase)" },
        { text:"Confitebor Domino ex toto corde meo; narrabo omnes mirabilia tua.", ref:"Psalmus 9:1 (paraphrase)" },
        { text:"Cantate Domino in gratia; psallite Deo nostro cithara!", ref:"Psalmus 147:7 (paraphrase)" },
        { text:"Offerite sacrificium gratiae Deo et vota vestra ad Altissimum adimplete.", ref:"Psalmus 50:14 (paraphrase)" },
        { text:"Benedic Domino, anima mea, et noli oblivisci omnia beneficia eius.", ref:"Psalmus 103:2 (paraphrase)" }
      ],
      de:[
        { text:"Danket in allen Dingen; denn das ist der Wille Gottes in Christus Jesus.", ref:"1 Thessalonicher 5,18 (paraphrase)" },
        { text:"Danket dem Herrn; denn er ist gut, und seine Güte währet ewig.", ref:"Psalm 107,1 (paraphrase)" },
        { text:"Tretet ein mit Danksagung in seine Tore.", ref:"Psalm 100,4 (paraphrase)" },
        { text:"Dank sei Gott für sein unbeschreibliches Geschenk!", ref:"2 Korinther 9,15 (paraphrase)" },
        { text:"Ich will dem Herrn danken von ganzem Herzen und alle deine Wunder verkünden.", ref:"Psalm 9,1 (paraphrase)" },
        { text:"Singt dem Herrn mit Dank; spielt unserem Gott auf der Leier!", ref:"Psalm 147,7 (paraphrase)" },
        { text:"Bringt Gott ein Dankopfer dar und erfüllt eure Gelübde dem Höchsten.", ref:"Psalm 50,14 (paraphrase)" },
        { text:"Lobe den Herrn, meine Seele, und vergiss nicht alle seine Wohltaten.", ref:"Psalm 103,2 (paraphrase)" }
      ],
      it:[
        { text:"Ringraziate in ogni circostanza; questa è la volontà di Dio in Cristo Gesù.", ref:"1 Tessalonicesi 5:18 (paraphrase)" },
        { text:"Date grazie al Signore perché è buono; il suo amore dura per sempre.", ref:"Salmo 107:1 (paraphrase)" },
        { text:"Entrate nei suoi cancelli con ringraziamento!", ref:"Salmo 100:4 (paraphrase)" },
        { text:"Grazie a Dio per il dono ineffabile!", ref:"2 Corinzi 9:15 (paraphrase)" },
        { text:"Rendo grazie al Signore con tutto il cuore; racconterò tutte le tue meraviglie.", ref:"Salmo 9:1 (paraphrase)" },
        { text:"Cantate al Signore con gratitudine; suonate al nostro Dio con la cetra!", ref:"Salmo 147:7 (paraphrase)" },
        { text:"Offrite a Dio un sacrificio di ringraziamento e adempiete i vostri voti all’Altissimo.", ref:"Salmo 50:14 (paraphrase)" },
        { text:"Benedici il Signore, anima mia, e non dimenticare tutti i suoi benefici.", ref:"Salmo 103:2 (paraphrase)" }
      ]
    },
    prayers: {
      en: "Gracious God, thank you for your countless gifts. Open my heart to receive and to give thanks always. Amen.",
      la: "Deus gratus, gratias ago pro donis tuis. Aperi cor meum. Amen.",
      de: "Gnädiger Gott, danke für deine Gaben. Öffne mein Herz zur Dankbarkeit. Amen.",
      it: "Dio misericordioso, grazie per i tuoi doni. Apri il mio cuore alla gratitudine. Amen."
   },
    saint: {
      text: "Get used to lifting your heart to God, in acts of thanksgiving, many times a day. Because He gives you this and that… Because you have been despised… Because you haven’t what you need or because you have. Thank Him for everything, because everything is good.",
      author: "St. Josemaría Escrivá"
    }
  },
];

/* ---------- Application state ---------- */
const state = {
  lang: localStorage.getItem('sb.lang') || 'en',
  activeMood: '',
  index: 0,
};

/* ---------- DOM refs ---------- */
const languageSelect = document.getElementById('languageSelect');
const moodsListEl = document.getElementById('moodsList');
const moodsModal = document.getElementById('moodsModal');
const openMoodsBtn = document.getElementById('openMoodsBtn') || document.getElementById('openMoodsBottom');
const closeMoodsBtn = document.getElementById('closeMoods') || document.getElementById('closeMoodsBottom');
const verseInner = document.getElementById('verseInner');
const verseTextEl = document.getElementById('verseText');
const verseRefEl = document.getElementById('verseRef');
const prayerToggle = document.getElementById('prayerToggle');
const prayerBox = document.getElementById('prayerBox');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const copyBtn = document.getElementById('copyBtn');
const saintBtn = document.getElementById('saintBtn'); // new
const shareBtn = document.getElementById('shareBtn');
const randomBtn = document.getElementById('randomBtn');
const saveSplitBtn = document.getElementById('saveSplit'); // new save location
const viewSavedBtn = document.getElementById('viewSaved'); // kept id for compatibility (right half)
const savedCountEl = document.getElementById('savedCount');
const mainTitle = document.getElementById('mainTitle');
const mainSubtitle = document.getElementById('mainSubtitle');

const saintModal = document.getElementById('saintModal');
const saintQuoteEl = document.getElementById('saintQuote');
const saintAuthorEl = document.getElementById('saintAuthor');
const closeSaint = document.getElementById('closeSaint') || document.getElementById('closeSaintBottom');

/* ---------- Initialization helpers ---------- */

function createLanguageOptions(){
  languageSelect.innerHTML = '';
  LANGUAGES.forEach(l => {
    const opt = document.createElement('option');
    opt.value = l.code;
    opt.textContent = l.label;
    languageSelect.appendChild(opt);
  });
  languageSelect.value = state.lang;
  languageSelect.addEventListener('change', ()=>{
    state.lang = languageSelect.value;
    try{ localStorage.setItem('sb.lang', state.lang); }catch(e){}
    showVerse(false);
    updatePrayerUI();
  });
}

function createMoodButtons(){
  moodsListEl.innerHTML = '';
  moods.forEach(m => {
    const btn = document.createElement('button');
    btn.className = 'mood';
    btn.setAttribute('data-id', m.id);
    btn.setAttribute('role','listitem');
    btn.tabIndex = 0;
    btn.innerHTML = `<div>${m.label}</div>`;
    btn.addEventListener('click', ()=> selectMood(m.id));
    moodsListEl.appendChild(btn);
  });
}

/* ---------- UI / Interaction ---------- */

function openMoods(){
  moodsModal.classList.remove('hidden');
}
function closeMoods(){
  moodsModal.classList.add('hidden');
}
if(document.getElementById('openMoodsBtn')) document.getElementById('openMoodsBtn').addEventListener('click', openMoods);
if(document.getElementById('openMoodsBottom')) document.getElementById('openMoodsBottom').addEventListener('click', openMoods);
if(document.getElementById('closeMoods')) document.getElementById('closeMoods').addEventListener('click', closeMoods);
if(document.getElementById('closeMoodsBottom')) document.getElementById('closeMoodsBottom').addEventListener('click', closeMoods);
moodsModal.addEventListener('click', (e)=>{ if(e.target === moodsModal) closeMoods(); });

function selectMood(id){
  if(state.activeMood === id){
    state.index = 0; // restart index if same mood tapped
  } else {
    state.activeMood = id;
    state.index = 0;
  }
  updateActiveUI();
  showVerse();
  persistLastMood();
  updatePrayerUI();
  closeMoods();
}

function updateActiveUI(){
  document.querySelectorAll('.mood').forEach(el=>{
    el.classList.toggle('active', el.getAttribute('data-id') === state.activeMood);
  });
  const mood = moods.find(m => m.id === state.activeMood);
  mainTitle.textContent = mood ? mood.label : 'Choose a mood to begin';
  mainSubtitle.textContent = mood ? `Verse for when you're feeling ${mood.label.toLowerCase()}.` : 'We will show a Bible verse that fits what you feel.';
}

function showVerse(animate=true){
  const mood = moods.find(m => m.id === state.activeMood);
  if(!mood){
    verseTextEl.innerHTML = '<em class="muted">No mood selected yet. Tap the book icon to choose a mood.</em>';
    verseRefEl.textContent = '';
    prayerToggle.style.display = 'none';
    prayerBox.style.display = 'none';
    return;
  }

  const lang = state.lang || 'en';
  const versesForLang = (mood.verses && mood.verses[lang]) ? mood.verses[lang] : (mood.verses && mood.verses['en']) ? mood.verses['en'] : [];
  if(versesForLang.length === 0){
    verseTextEl.innerHTML = '<em class="muted">No verses available for this mood in the selected language.</em>';
    verseRefEl.textContent = '';
    prayerToggle.style.display = 'none';
    prayerBox.style.display = 'none';
    return;
  }

  // clamp index
  if(state.index < 0) state.index = versesForLang.length - 1;
  if(state.index >= versesForLang.length) state.index = 0;
  const v = versesForLang[state.index];

  // animate
  if(animate){
    verseInner.classList.add('verse-enter');
    setTimeout(()=> {
      verseTextEl.innerHTML = `<div style="font-size:20px">${escapeHtml(v.text)}</div>`;
      verseRefEl.innerHTML = `<div class="verse-ref">${escapeHtml(v.ref)}</div>`;
      requestAnimationFrame(()=> verseInner.classList.remove('verse-enter'));
    }, 90);
  } else {
    verseTextEl.innerHTML = `<div style="font-size:20px">${escapeHtml(v.text)}</div>`;
    verseRefEl.innerHTML = `<div class="verse-ref">${escapeHtml(v.ref)}</div>`;
  }

  updatePrayerUI();
}

function updatePrayerUI(){
  const mood = moods.find(m => m.id === state.activeMood);
  if(!mood || !mood.prayers) {
    prayerToggle.style.display = 'none';
    prayerBox.style.display = 'none';
    return;
  }
  const prayerText = mood.prayers[state.lang] || mood.prayers['en'];
  if(!prayerText){
    prayerToggle.style.display = 'none';
    prayerBox.style.display = 'none';
    return;
  }
  prayerToggle.style.display = 'inline-block';
  prayerToggle.textContent = (prayerBox.style.display === 'block') ? 'Hide Prayer' : 'Show Prayer';
  if(prayerBox.style.display === 'block'){
    prayerBox.innerHTML = escapeHtml(prayerText);
  } else {
    prayerBox.innerHTML = '';
  }
}

/* ---------- Controls ---------- */
function nextVerse(){ state.index++; showVerse(); }
function prevVerse(){ state.index--; showVerse(); }

if(nextBtn) nextBtn.addEventListener('click', ()=>{ nextVerse(); });
if(prevBtn) prevBtn.addEventListener('click', ()=>{ prevVerse(); });

if(copyBtn) copyBtn.addEventListener('click', async ()=>{
  const mood = moods.find(m=>m.id===state.activeMood);
  if(!mood) return;
  const lang = state.lang || 'en';
  const versesForLang = (mood.verses && mood.verses[lang]) ? mood.verses[lang] : mood.verses['en'];
  if(!versesForLang) return;
  const v = versesForLang[state.index];
  try{
    await navigator.clipboard.writeText(`${v.text}\n— ${v.ref}`);
    showToast('Copied');
  }catch(e){
    showToast('Copy failed');
  }
});

if(shareBtn) shareBtn.addEventListener('click', async ()=>{
  const mood = moods.find(m=>m.id===state.activeMood);
  if(!mood) return;
  const lang = state.lang || 'en';
  const versesForLang = (mood.verses && mood.verses[lang]) ? mood.verses[lang] : mood.verses['en'];
  if(!versesForLang) return;
  const v = versesForLang[state.index];
  const langLabel = (LANGUAGES.find(l=>l.code===state.lang)||{label:state.lang}).label;
  const payload = { title: `Verse (${langLabel})`, text: `${v.text}\n— ${v.ref}` };
  if(navigator.share){
    try{ await navigator.share(payload); }catch(e){ showToast('Share cancelled'); }
  } else {
    try{ await navigator.clipboard.writeText(payload.text); showToast('Verse copied (no native share)'); }catch(e){ showToast('Share not available'); }
  }
});

if(saveSplitBtn) saveSplitBtn.addEventListener('click', ()=>{
  const mood = moods.find(m=>m.id===state.activeMood);
  if(!mood){
    showToast('Select a mood first');
    return;
  }
  const lang = state.lang || 'en';
  const versesForLang = (mood.verses && mood.verses[lang]) ? mood.verses[lang] : mood.verses['en'];
  if(!versesForLang) return;
  const v = versesForLang[state.index];
  saveVerse({ mood: mood.label, moodId: mood.id, text: v.text, ref: v.ref, lang, ts: Date.now() });
  showToast('Saved');
});

if(viewSavedBtn) viewSavedBtn.addEventListener('click', ()=>{
  const saved = loadSaved();
  if(!saved || saved.length === 0){
    alert('No saved verses yet.');
    return;
  }
  const lines = saved.map(s => `${s.mood} (${s.lang}) — ${s.text} — ${s.ref}`).join('\n\n');
  const w = window.open('', '_blank', 'width=600,height=600,scrollbars=1');
  const doc = w.document;
  doc.write('<pre style="white-space:pre-wrap;font-family:Inter,Arial;padding:18px;">' + escapeHtml(lines) + '</pre>');
  doc.title = 'Saved verses';
});

if(randomBtn) randomBtn.addEventListener('click', ()=>{
  const mi = Math.floor(Math.random() * moods.length);
  state.activeMood = moods[mi].id;
  const lang = state.lang || 'en';
  const versesForLang = (moods[mi].verses && moods[mi].verses[lang]) ? moods[mi].verses[lang] : moods[mi].verses['en'];
  state.index = Math.floor(Math.random() * versesForLang.length);
  updateActiveUI();
  showVerse();
  persistLastMood();
  updatePrayerUI();
});

/* Saint guidance behavior */
function openSaintModal(){
  const mood = moods.find(m => m.id === state.activeMood);
  if(!mood){
    showToast('Select a mood first to see saint guidance.');
    return;
  }
  if(mood.saint && mood.saint.text){
    document.getElementById('saintTitle').textContent = `${mood.label} — Saint guidance`;
    saintQuoteEl.textContent = mood.saint.text;
    saintAuthorEl.textContent = mood.saint.author ? `— ${mood.saint.author}` : '';
  } else {
    document.getElementById('saintTitle').textContent = 'Saint guidance';
    saintQuoteEl.textContent = 'No saint guidance available for this mood.';
    saintAuthorEl.textContent = '';
  }
  saintModal.classList.remove('hidden');
}
if(saintBtn) saintBtn.addEventListener('click', openSaintModal);
if(closeSaint) closeSaint.addEventListener('click', ()=> saintModal.classList.add('hidden'));
document.getElementById('closeSaintBottom')?.addEventListener('click', ()=> saintModal.classList.add('hidden'));
saintModal.addEventListener('click', (e)=>{ if(e.target === saintModal) saintModal.classList.add('hidden'); });

if(prayerToggle) prayerToggle.addEventListener('click', ()=>{
  const mood = moods.find(m=>m.id===state.activeMood);
  if(!mood || !mood.prayers) return;
  const prayerText = mood.prayers[state.lang] || mood.prayers['en'];
  if(!prayerText) return;
  if(prayerBox.style.display === 'block'){
    prayerBox.style.display = 'none';
    prayerBox.innerHTML = '';
    prayerToggle.setAttribute('aria-expanded','false');
    prayerToggle.textContent = 'Show Prayer';
  } else {
    prayerBox.style.display = 'block';
    prayerBox.innerHTML = escapeHtml(prayerText);
    prayerToggle.setAttribute('aria-expanded','true');
    prayerToggle.textContent = 'Hide Prayer';
  }
});

/* ---------- Saving utilities ---------- */
function saveVerse(item){
  const arr = loadSaved() || [];
  arr.unshift(item);
  localStorage.setItem('sb.saved', JSON.stringify(arr.slice(0,200)));
  updateSavedCount();
}
function loadSaved(){
  try{ return JSON.parse(localStorage.getItem('sb.saved') || '[]'); }catch(e){ return []; }
}
function updateSavedCount(){
  const n = loadSaved().length;
  savedCountEl.textContent = `${n} verse${n !== 1 ? 's' : ''}`;
}

/* ---------- Keyboard & toasts ---------- */
window.addEventListener('keydown', (e)=>{
  if(e.key === 'ArrowRight'){ nextVerse(); e.preventDefault(); }
  if(e.key === 'ArrowLeft'){ prevVerse(); e.preventDefault(); }
  if(e.key === ' '){ nextVerse(); e.preventDefault(); }
});

let toastTimer = null;
function showToast(msg){
  let toast = document.getElementById('sb_toast');
  if(!toast){
    toast = document.createElement('div'); toast.id = 'sb_toast';
    Object.assign(toast.style, {
      position:'fixed', left:'50%', transform:'translateX(-50%)',
      bottom:'36px', background:'linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02))',
      color:'#eaf6ff', padding:'10px 16px', borderRadius:'10px', border:'1px solid rgba(255,255,255,0.04)',
      boxShadow:'0 8px 26px rgba(2,6,23,0.6)', zIndex:9999, fontSize:'13px'
    });
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  if(toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{ toast.style.opacity = '0'; }, 2200);
}

/* ---------- Persistence: last mood + language ---------- */
function persistLastMood(){
  try{ localStorage.setItem('sb.lastMood', state.activeMood || ''); }catch(e){}
}
function loadLastMood(){
  try{
    const id = localStorage.getItem('sb.lastMood');
    if(id){
      const exists = moods.some(m => m.id === id);
      if(exists) state.activeMood = id;
    }
  }catch(e){}
}

/* ---------- Utilities ---------- */
function escapeHtml(s){
  if(!s) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ---------- Initial render ---------- */
createMoodButtons();
createLanguageOptions();
loadLastMood();
updateActiveUI();
if(state.activeMood){ showVerse(false); updatePrayerUI(); }
updateSavedCount();

// accessibility: focus first mood button
setTimeout(()=>{
  const first = document.querySelector('.mood');
  if(first) first.focus();
},200);
