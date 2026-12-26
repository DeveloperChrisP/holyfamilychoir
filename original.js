// const { createElement } = require("react");
// const lyrics = require("./lyrics");  

// const { createElement } = require("react");

// const { createElement } = require("react");
const allLiturgies = [];
const allAcclamations = [];
const allAcclamationSettings = [];
const allPsalms = [];
const allAlleluiaVerses = [];

const todaysDate = new Date();
const offertoryExtras =
    ["Taste & See",
        "God has chosen me",
        "Magnificat",
        "We come to your feast",
        "Come to the river",
        "This little light of mine",
        "Bread of life",
        "Eat this bread",
        "10,000 reasons",
        "In Christ alone",
        "Turn to me"
    ];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]




var accordion = document.querySelector("article.accordion");
var wrapper = document.querySelector(".wrapper");
var count;
var scrollSpeed = 100; //needs to match 1/2 of CSS Time

let allHymns = [];
togglePanels();
function togglePanels() {
    const allPanels = document.querySelectorAll(".accordion_panel");
    const mainPanel = document.querySelector(".accordion");
    const navArrows = document.querySelectorAll("button.up, button.down");

    navArrows.forEach(btn => {
        btn.classList.toggle("hidden");

    })
    mainPanel.classList.toggle("hidden");
    allPanels.forEach((panel) => {
        panel.classList.toggle("hidden");
    });
    document.querySelector(".wrapper").classList.toggle("restrictHeight");
    document.getElementById("search").classList.toggle("hidden");
    document.getElementById("magnifyingGlass").classList.toggle("hidden");

}
// wrapper.addEventListener('pointerdown', dragButtonsStartingPosition, false);
// wrapper.addEventListener("pointerup", endOfTouch);
const queuedVideos = [];
function Hymn(title, hymnNumber, sheetMusic, vocalPart, video, lyrics, img, imgTimer) {
    this.title = title;
    this.hymnNumber = hymnNumber;
    this.sheetMusic = sheetMusic;
    this.vocalPart = vocalPart;
    this.video = video;
    this.lyrics = lyrics;
    this.img = img;
    this.imgTimer = imgTimer;
    count++;
    allHymns.push(this);
}
function createLyricObject(lyrics) {
    const lyricObject = {
    }
};

function Liturgy(date, occasion, year, selector, hymn, instrumental, psalm, alleluia) {
    this.date = date;
    this.occasion = occasion;
    this.year = year;
    this.selector = selector;
    this.hymn = grabHymnObject(hymn);
    this.instrumental = grabInstrumentalObject(instrumental);
    this.psalm = grabPsalmObject(psalm);
    this.alleluia = grabAlleluiaObject(alleluia);

    if (date.getDay() != 0) { date.setHours(20); date.setMinutes(30); } // If next Liturgy is not a Sunday - set time to 19:30 (so Next Up Liturgy remains for evening masses)
    else {
        date.setHours(10); date.setMinutes(30);
    }
    allLiturgies.push(this);
}
function Psalm(number, verse, response, pdf, img, audio) {
    this.number = number;
    this.verse = verse;
    this.response = response;
    this.pdf = pdf;
    this.img = img;
    this.audio = audio;
    allPsalms.push(this);
}
function AlleluiaVerse(ref, line1, line2) {
    this.ref = ref;
    this.line1 = line1;
    this.line2 = line2;
    allAlleluiaVerses.push(this);
}

function Acclamation(massTitle, title, sheetMusic, vocalPart, video) {
    this.massTitle = massTitle;
    this.title = title;
    this.sheetMusic = sheetMusic;
    this.vocalPart = vocalPart;
    this.video = video;
    allAcclamations.push(this);
}

function AcclamationSetting(massTitle, composer, acclamation) {
    this.massTitle = massTitle;
    this.composer = composer;

    this.acclamation = grabAcclamationObject(acclamation);
    allAcclamationSettings.push(this);

}

function grabAcclamationObject(massTitle) {
    //return array of hymn objects (up to 8) depending on how many are requested in 'new liturgy'
    // if (massTitle !== undefined)
    var hymns = allAcclamations.filter(x => (x.massTitle.toLowerCase() == massTitle.toLowerCase()));

    return hymns;
}



function grabPsalmObject(psalmResponse) {
    //return array of hymn objects (up to 8) depending on how many are requested in 'new liturgy'

    if (psalmResponse !== undefined && psalmResponse !== "") {
        // psalmNumber.forEach(input => {
        let psalm = allPsalms.filter(x => (x.response == psalmResponse))[0]
        // }

        // )
        return psalm;
    }


    // if (psalmNumber !== undefined) {
    //     psalmNumber.forEach(input => {
    //         psalms.push(allPsalms.filter(x => (x.response.toLowerCase().replace(/,/g, "") == input.toLowerCase().replace(/,/g, "")))[0])
    //     }

    //     )
    // }


}
function grabAlleluiaObject(alleluiaRef) {
    //return array of hymn objects (up to 8) depending on how many are requested in 'new liturgy'

    if (alleluiaRef !== undefined && alleluiaRef !== "") {
        // psalmNumber.forEach(input => {
        let alleluia = allAlleluiaVerses.filter(x => (x.ref == alleluiaRef))[0]
        // }

        // )
        return alleluia;
    }
}



new Psalm("Daniel 3", "52. 53. 54. 55. 56. ℟52b", "To be praised and highly exalted for ever!", "./music/psalms/Psalm Daniel 3/sheetmusic/Psalm Daniel 3 - Melody.pdf", "./music/psalms/Psalm Daniel 3/sheetmusic/Psalm Daniel 3.png", { "SATB": "./music/psalms/Psalm Daniel 3/audio/Psalm Daniel 3 - SATB.mp3", "Melody": "./music/psalms/Psalm Daniel 3/audio/Psalm Daniel 3 - Melody.mp3", "Alto": "./music/psalms/Psalm Daniel 3/audio/Psalm Daniel 3 - Alto.mp3", "Tenor": "./music/psalms/Psalm Daniel 3/audio/Psalm Daniel 3 - Tenor.mp3", "Bass": "./music/psalms/Psalm Daniel 3/audio/Psalm Daniel 3 - Bass.mp3" })
new Psalm("18(17)", "2-3a. 3b-4. 47, 51ab. ℟2", "I love you, Lord, my strength.", "./music/psalms/Psalm 18(17)/sheetmusic/Psalm 18(17).pdf", "./music/psalms/Psalm 18(17)/sheetmusic/Psalm 18(17).jpg")
new Psalm("23(22)", "1-3a. 3b-4. 5. 6. ℟1", "In the Lord's own house shall I dwell for length of days unending.", "./music/psalms/Psalm 23(22)/sheetmusic/Psalm 23(22).pdf", "./music/psalms/Psalm 23(22)/sheetmusic/Psalm 23(22).jpg", "./music/psalms/Psalm 23(22)/audio/Psalm 23(22) - melody.mp3")
new Psalm("23(22)", "1-2a. 2b-3. 5. 6. ℟1", "The Lord is my shepherd; there is nothing I shall want.", "./music/psalms/Psalm 23(22)/sheetmusic/Psalm 23(22)v2.pdf", "./music/psalms/Psalm 23(22)/sheetmusic/Psalm 23(22)v2.jpg")
new Psalm("24(23)", "1-2. 3-4b. 5-6. ℟ cf. 6", "Such are the people who seek your face, O Lord.", "./music/psalms/Psalm 24(23)/sheetmusic/Psalm 24(23).pdf", "./music/psalms/Psalm 24(23)/sheetmusic/Psalm 24(23).jpg", { "melody": "./music/psalms/Psalm 24(23)/audio/Psalm 24(23) - melody.mp3", "alto": "./music/psalms/Psalm 24(23)/audio/Psalm 24(23) - alto.mp3", "Tenor": "./music/psalms/Psalm 24(23)/audio/Psalm 24(23) - tenor.mp3", "Bass": "./music/psalms/Psalm 24(23)/audio/Psalm 24(23) - bass.mp3", "SATB": "./music/psalms/Psalm 24(23)/audio/Psalm 24(23) - SATB.mp3" })
new Psalm("27(26)", "1. 4. 7-8a. ℟13", "I believe I shall see the Lord's goodness in the land of the living.", "./music/psalms/Psalm 27(26)/sheetmusic/Psalm - 7th Sunday of Easter (A).pdf", "", "./music/psalms/Psalm 27(26)/audio/Psalm 27(26).mp3")
new Psalm("34(33)", "2-3. 4-5. 6-7. 8-9. ℟5", "From all my terrors the Lord set me free.", "./music/psalms/Psalm 34(33)/sheetmusic/Psalm 34(33) - SATB.pdf", "./music/psalms/Psalm 34(33)/sheetmusic/Psalm 34(33).png", { "SATB": "./music/psalms/Psalm 34(33)/audio/Psalm 34(33) - SATB.mp3", "Melody": "./music/psalms/Psalm 34(33)/audio/Psalm 34(33) - Melody.mp3", "Alto": "./music/psalms/Psalm 34(33)/audio/Psalm 34(33) - Alto.mp3", "Tenor": "./music/psalms/Psalm 34(33)/audio/Psalm 34(33) - Tenor.mp3", "Bass": "./music/psalms/Psalm 34(33)/audio/Psalm 34(33) - Bass.mp3" })
new Psalm("45(44)", "10. 11. 12. 16. ℟10b", "On your right stands the queen in gold of Ophir")
new Psalm("63(62)", "2. 3-4. 5-6. 7-8. ℟2b", "For you my soul is thirsting, O Lord, my God.", "./music/psalms/Psalm 63(62)/sheetmusic/Psalm 63(62)v2.pdf", "./music/psalms/Psalm 63(62)/sheetmusic/Psalm 63(62).jpg", { "SATB": "./music/psalms/Psalm 63(62)/audio/Psalm 63(62) - satb.mp3", "Melody": "./music/psalms/Psalm 63(62)/audio/Psalm 63(62) - Melody.mp3", "Alto": "./music/psalms/Psalm 63(62)/audio/Psalm 63(62) - alto.mp3", "Tenor": "./music/psalms/Psalm 63(62)/audio/Psalm 63(62) - tenor.mp3", "Bass": "./music/psalms/Psalm 63(62)/audio/Psalm 63(62) - bass.mp3" })
new Psalm("65(64)", "10a-d. 10e-11. 12-13. 14. ℟ Luke 8:8", "Some seed fell into good soil and yielded its fruit.", "", "./music/psalms/Psalm 65(64)/sheetmusic/Psalm 65(64).jpg", "./music/psalms/Psalm 65(64)/audio/Psalm 65(64) - Melody.mp3")
new Psalm("66(65)", "1-3a. 4-5. 6-7a. 16, 20. ℟1", "Cry out with joy to God, all the earth.", "./music/psalms/Psalm 66(65)/sheetmusic/Psalm - 6th Sunday of Easter (A).pdf")
new Psalm("69(68)", "8-10. 14, 17. 33-35. ℟14c", "In your great mercy, answer me, O Lord.", "", "./music/psalms/Psalm 69(68)/sheetmusic/Psalm 69(68).jpg", { "SATB": "./music/psalms/Psalm 69(68)/audio/Psalm 69(68) - SATB.mp3", "Melody": "./music/psalms/Psalm 69(68)/audio/Psalm 69(68) - Melody.mp3", "Alto": "./music/psalms/Psalm 69(68)/audio/Psalm 69(68) - Alto.mp3", "Tenor": "./music/psalms/Psalm 69(68)/audio/Psalm 69(68) - Tenor.mp3", "Bass": "./music/psalms/Psalm 69(68)/audio/Psalm 69(68) - Bass.mp3" })
new Psalm("80(79)", "9, 12. 13-14. 15-16. 19-20. ℟ Isaiah 5:7a", "The vineyard of the Lord is the house of Israel.", "./music/psalms/Psalm 80(79)/Psalm 80(79).pdf", "./music/psalms/Psalm 80(79)/Psalm 80(79).jpg")
new Psalm("80(79)", "2ac, 3b, 15-16. 18-19. ℟4", "Bring us back, O God; let your face shine forth, and we shall be saved.", "", "./music/psalms/Psalm 80(79)/sheetmusic/Psalm 80(79)v2.jpg", { "Melody": "./music/psalms/Psalm 80(79)/audio/Psalm 80(79)v2 - Melody.mp3", "SATB": "./music/psalms/Psalm 80(79)/audio/Psalm 80(79)v2 - SATB.mp3", "Alto": "./music/psalms/Psalm 80(79)/audio/Psalm 80(79)v2 - Alto.mp3", "Tenor": "./music/psalms/Psalm 80(79)/audio/Psalm 80(79)v2 - Tenor.mp3", "Bass": "./music/psalms/Psalm 80(79)/audio/Psalm 80(79)v2 - Bass.mp3" })
new Psalm("85(84)", "9ab, 10. 11-12. 13-14. ℟8", "Show us, O Lord, your mercy, and grant us your salvation.", "./music/psalms/Psalm 85(84)/sheetmusic/Psalm 85(84)v2.pdf", "./music/psalms/Psalm 85(84)/sheetmusic/Psalm 85(84)v2.jpg", "./music/psalms/Psalm 85(84)/audio/Psalm 85(84)v2 - Melody.mp3")
new Psalm("86(85)", "5-6. 9-10. 15-16a. ℟5a", "O Lord, you are good and forgiving.", "./music/psalms/Psalm 86(85)/sheetmusic/Psalm 86(85).pdf", "./music/psalms/Psalm 86(85)/sheetmusic/Psalm 86(85).jpg", { "SA": "./music/psalms/Psalm 86(85)/audio/Psalm 86(85) - SA.mp3", "Melody": "./music/psalms/Psalm 86(85)/audio/Psalm 86(85) - Melody.mp3", "Alto": "./music/psalms/Psalm 86(85)/audio/Psalm 86(85) - Alto.mp3" })
new Psalm("89(88)", "2-3. 4-5. 27, 29. ℟37a", "I will sing for ever of your mercies, O Lord.", "./music/psalms/Psalm 89(88)/sheetmusic/Psalm 89(88).pdf", "./music/psalms/Psalm 89(88)/sheetmusic/Psalm 89(88).jpg", { "SATB": "./music/psalms/Psalm 89(88)/audio/Psalm 89(88) - SATB.mp3", "Melody": "./music/psalms/Psalm 89(88)/audio/Psalm 89(88) - Melody.mp3", "Alto": "./music/psalms/Psalm 89(88)/audio/Psalm 89(88) - Alto.mp3", "Tenor": "./music/psalms/Psalm 89(88)/audio/Psalm 89(88) - Tenor.mp3", "Bass": "./music/psalms/Psalm 89(88)/audio/Psalm 89(88) - Bass.mp3" })
new Psalm("95(94)", "1-2. 6-7b. 7c-9. ℟7c, 8a", "O that today you would listen to his voice! ‘Harden not your hearts.’", "./music/psalms/Psalm 95(94)/sheetmusic/Psalm 95(94) - Piano.pdf", "./music/psalms/Psalm 95(94)/sheetmusic/Psalm 95(94) - SATB.jpg", { "SATB": "./music/psalms/Psalm 95(94)/audio/Psalm 95(94) - SATB.mp3", "Melody": "./music/psalms/Psalm 95(94)/audio/Psalm 95(94) - Melody.mp3", "Alto": "./music/psalms/Psalm 95(94)/audio/Psalm 95(94) - Alto.mp3", "Tenor": "./music/psalms/Psalm 95(94)/audio/Psalm 95(94) - Tenor.mp3", "Bass": "./music/psalms/Psalm 95(94)/audio/Psalm 95(94) - Bass.mp3", "Piano": "./music/psalms/Psalm 95(94)/audio/Psalm 95(94) - Piano.mp3" })
new Psalm("96(95)", "1, 3. 4-5. 7-8. 9-10a, c. ℟7b", "Ascribe to the Lord glory and power.", "./music/psalms/Psalm 96(95)/sheetmusic/Psalm 96(95).pdf")
new Psalm("98(97)", "1. 2-3b. 3c-4. 5-6. ℟3cd", "All the ends of the earth have seen the salvation of our God.", "./music/psalms/Psalm 98(97)/sheetmusic/Psalm 98(97).pdf", "./music/psalms/Psalm 98(97)/sheetmusic/Psalm 98(97).jpg", "./music/psalms/Psalm 98(97)/audio/Psalm 98(97) - melody.mp3")
new Psalm("100(99)", "1-2. 3. 5. ℟3c", "We are his people, the sheep of his flock.", "", "./music/psalms/Psalm 100(99)/sheetmusic/Psalm 100(99).jpg", { "SATB": "./music/psalms/Psalm 100(99)/audio/Psalm 100(99) - SATB.mp3", "Melody": "./music/psalms/Psalm 100(99)/audio/Psalm 100(99) - Melody.mp3", "Alto": "./music/psalms/Psalm 100(99)/audio/Psalm 100(99) - Alto.mp3", "Tenor": "./music/psalms/Psalm 100(99)/audio/Psalm 100(99) - Tenor.mp3", "Bass": "./music/psalms/Psalm 100(99)/audio/Psalm 100(99) - Bass.mp3" })
new Psalm("103(102)", "1-2. 3-4. 9-10. 11-12. ℟8", "The Lord is compassionate and gracious, slow to anger and rich in mercy.", "./music/psalms/Psalm 103(102)/sheetmusic/Psalm 103(102).pdf", "./music/psalms/Psalm 103(102)/sheetmusic/Psalm 103(102).jpg", { "SATB": "./music/psalms/Psalm 103(102)/audio/Psalm 103(102) - SATB.mp3", "Melody": "./music/psalms/Psalm 103(102)/audio/Psalm 103(102) - Melody.mp3", "Alto": "./music/psalms/Psalm 103(102)/audio/Psalm 103(102) - Alto.mp3", "Tenor": "./music/psalms/Psalm 103(102)/audio/Psalm 103(102) - Tenor.mp3", "Bass": "./music/psalms/Psalm 103(102)/audio/Psalm 103(102) - Bass.mp3", "Piano": "./music/psalms/Psalm 103(102)/audio/Psalm 103(102) - Piano.mp3" })
new Psalm("104(103)", "1ab, 24ac. 29b-30. 31, 34. ℟ cf. 30", "Send forth your spirit, O Lord, and renew the face of the earth.", "./music/psalms/Psalm 104(103)/sheetmusic/Psalm 104(103) - SATB.pdf", "./music/psalms/Psalm 104(103)/sheetmusic/Psalm 104(103).jpg", { "SATB": "./music/psalms/Psalm 104(103)/audio/Psalm 104(103) - SATB.mp3", "Melody": "./music/psalms/Psalm 104(103)/audio/Psalm 104(103) - Melody.mp3", "Alto": "./music/psalms/Psalm 104(103)/audio/Psalm 104(103) - Alto.mp3", "Tenor": "./music/psalms/Psalm 104(103)/audio/Psalm 104(103) - Tenor.mp3", "Bass": "./music/psalms/Psalm 104(103)/audio/Psalm 104(103) - Bass.mp3" })
new Psalm("105(104)", "1-2. 3-4. 6-7. 8-9. ℟7a, 8a.", "He, the Lord, is our God; he remembers his covenant for ever.", "./music/psalms/Psalm 105(104)/sheetmusic/Psalm 105(104).pdf", "./music/psalms/Psalm 105(104)/sheetmusic/Psalm 105(104).jpg")
new Psalm("119(118)", "57, 72. 76-77. 127-128. 129-130. ℟97a", "O Lord, how I love your law!", "./music/psalms/Psalm 119(118)/sheetmusic/Psalm 119(118).pdf", "", "")
new Psalm("128(127)", "1-2. 3. 4-5. ℟1a", "Blessed are all who fear the Lord.", "./music/psalms/Psalm 128(127)/sheetmusic/Psalm 128(127).pdf", "./music/psalms/Psalm 128(127)/sheetmusic/Psalm 128(127).jpg", "./music/psalms/Psalm 128(127)/audio/Psalm 128(127).mp3")
new Psalm("138(137)", "1-2a. 2bc, 3. 6, 8bc. ℟8bc", "O Lord, your merciful love is eternal; discard not the work of your hands.")
new Psalm("145(144)", "1-2. 8-9. 10-11. 13c-14. ℟ cf. 1", "I will bless your name for ever, my God and king.", "./music/psalms/Psalm 145(144)/sheetmusic/Psalm 145(144).pdf")
new Psalm("145(144)", "8-9. 15-16. 17-18. ℟ cf. 16", "You open your hand and fulfil us, O Lord.", "./music/psalms/Psalm 145(144)/sheetmusic/Psalm 145(144)v2.pdf", ".//music/psalms/Psalm 145(144)/sheetmusic/Psalm 145(144)v2.jpg", { "SATB": "./music/psalms/Psalm 145(144)/audio/Psalm 145(144)v2 - SATB.mp3", "Melody": "./music/psalms/Psalm 145(144)/audio/Psalm 145(144)v2 - Melody.mp3", "Alto": "./music/psalms/Psalm 145(144)/audio/Psalm 145(144)v2 - Alto.mp3", "Tenor": "./music/psalms/Psalm 145(144)/audio/Psalm 145(144)v2 - Tenor.mp3", "Bass": "./music/psalms/Psalm 145(144)/audio/Psalm 145(144)v2 - Bass.mp3" })
new Psalm("145(144)", "2-3. 8-9. 17-18. ℟18a", "The Lord is close to all who call him.", "./music/psalms/Psalm 145(144)/sheetmusic/Psalm 145(144)v3.pdf", "./music/psalms/Psalm 145(144)/sheetmusic/Psalm 145(144)v3.jpg")
new Psalm("147", "12-13. 14-15. 19-20. ℟12a", "O Jerusalem, glorify the Lord!", "./music/psalms/Psalm 147/sheetmusic/Psalm 147 - SATB.pdf", "./music/psalms/Psalm 147/sheetmusic/Psalm 147.jpg", { "SATB": "./music/psalms/Psalm 147/audio/Psalm 147 - SATB.mp3", "Melody": "./music/psalms/Psalm 147/audio/Psalm 147 - Melody.mp3", "Alto": "./music/psalms/Psalm 147/audio/Psalm 147 - Alto.mp3", "Tenor": "./music/psalms/Psalm 147/audio/Psalm 147 - Tenor.mp3", "Bass": "./music/psalms/Psalm 147/audio/Psalm 147 - Bass.mp3" })

new AlleluiaVerse("John 14:18", "I will not leave you as orphans, says the Lord.", "I am going away and I will come to you, and your hearts will rejoice.")
new AlleluiaVerse("unknown", "Come, Holy Spirit, fill the hearts of your faithful", "and kindle in them the fire of your love.")
new AlleluiaVerse("Cf. Revelation 1:8", "Glory be to the Father, and to the Son, and to the Holy Spirit,", "the God who is and who was and who is to come.")
new AlleluiaVerse("John 6:51", "I am the living bread that came down from heaven, says the Lord.", "If anyone eats of this bread, he will live for ever.")
new AlleluiaVerse("Mark 1:15", "The kingdom of God is at hand;", "repent and believe in the gospel.")
new AlleluiaVerse("John 15:26b, 27a", "The Spirit of truth will bear witness about me, says the Lord,", "and you also will bear witness.")
new AlleluiaVerse("Matthew 16:18", "You are Peter, and on this rock I will build my Church,", "and the gates of hell shall not prevail against it.")
new AlleluiaVerse("unknown2", "The seed is the word of God, Christ the sower; all who find him will live for ever.")
new AlleluiaVerse("Matthew 11:25", "I thank you, Father, Lord of heaven and earth,", "you have revealed the secrets of the kingdom to little children.")
new AlleluiaVerse("Matthew 4:4b", "One does not live by bread alone,", "but by every word that comes forth from the mouth of God.")

new Acclamation("Mass of Christ the Saviour", "Glory to God", "./music/acclamations/Dan Schutte Mass/Glory to God/sheetmusic/Dan Schutte - Glory To God.pdf", { "sab": "./music/acclamations/Dan Schutte Mass/Glory to God/audio/mass of christ the saviour - glory to god - sab.mp3", "alto": "./music/acclamations/Dan Schutte Mass/Glory to God/audio/mass of christ the saviour - glory to god - alto.mp3", "bass": "./music/acclamations/Dan Schutte Mass/Glory to God/audio/mass of christ the saviour - glory to god - bass.mp3", "piano": "./music/acclamations/Dan Schutte Mass/Glory to God/audio/mass of christ the saviour - glory to god - piano.mp3" }, "https://www.youtube.com/embed/oeKKr2xIFMg?si=UTR02G3kyx-Hus-A")
new Acclamation("Mass of Christ the Saviour", "Gospel Acclamation Alleluia", "./music/acclamations/Dan Schutte Mass/Alleluia/sheetmusic/Dan Schutte - Gospel Acclamation_ Alleluia.pdf", { "sab": "./music/acclamations/Dan Schutte Mass/Alleluia/audio/mass of christ the saviour - gospel acclamation alleluia - sab.mp3", "melody": "./music/acclamations/Dan Schutte Mass/Alleluia/audio/mass of christ the saviour - gospel acclamation alleluia - melody.mp3", "alto": "./music/acclamations/Dan Schutte Mass/Alleluia/audio/mass of christ the saviour - gospel acclamation alleluia - alto.mp3", "bass": "./music/acclamations/Dan Schutte Mass/Alleluia/audio/mass of christ the saviour - gospel acclamation alleluia - bass.mp3", "piano": "./music/acclamations/Dan Schutte Mass/Alleluia/audio/mass of christ the saviour - gospel acclamation alleluia - piano.mp3" }, "https://www.youtube.com/embed/DreIf_d3pJw?si=W3C3sYTLAYejbknr")
new Acclamation("Mass of Christ the Saviour", "Lenten Gospel Acclamation", "./music/acclamations/Dan Schutte Mass/Lenten Gospel Acclamation/sheetmusic/Dan Schutte - Lenten Gospel Acclamation.pdf", { "sab": "./music/acclamations/Dan Schutte Mass/Lenten Gospel Acclamation/audio/mass of christ the saviour - lenten gospel acclamation - sab.mp3", "melody": "./music/acclamations/Dan Schutte Mass/Lenten Gospel Acclamation/audio/mass of christ the saviour - lenten gospel acclamation - melody.mp3", "alto": "./music/acclamations/Dan Schutte Mass/Lenten Gospel Acclamation/audio/mass of christ the saviour - lenten gospel acclamation - alto.mp3", "bass": "./music/acclamations/Dan Schutte Mass/Lenten Gospel Acclamation/audio/mass of christ the saviour - lenten gospel acclamation - bass.mp3", "piano": "./music/acclamations/Dan Schutte Mass/Lenten Gospel Acclamation/audio/mass of christ the saviour - lenten gospel acclamation - piano.mp3" }, "")
new Acclamation("Mass of Christ the Saviour", "Holy holy", "./music/acclamations/Dan Schutte Mass/Holy Holy/sheetmusic/Dan Schutte - Holy Holy.pdf", { "SAB": "./music/acclamations/Dan Schutte Mass/Holy Holy/audio/mass of christ the saviour - holy holy - sab.mp3", "melody": "./music/acclamations/Dan Schutte Mass/Holy Holy/audio/mass of christ the saviour - holy holy - melody.mp3", "alto": "./music/acclamations/Dan Schutte Mass/Holy Holy/audio/mass of christ the saviour - holy holy - alto.mp3", "bass": "./music/acclamations/Dan Schutte Mass/Holy Holy/audio/mass of christ the saviour - holy holy - bass.mp3" }, "https://www.youtube.com/embed/LsFxjynY5dw?si=-xN5UmeR6stjopkt")
new Acclamation("Mass of Christ the Saviour", "We proclaim your death", "./music/acclamations/Dan Schutte Mass/Memorial Acclamations/We proclaim your death/sheetmusic/Dan Schutte - We Proclaim Your Death.pdf", { "piano": "./music/acclamations/Dan Schutte Mass/Memorial Acclamations/We proclaim your death/audio/mass of christ the saviour - we proclaim your death - piano.mp3", "melody": "./music/acclamations/Dan Schutte Mass/Memorial Acclamations/We proclaim your death/audio/mass of christ the saviour - we proclaim your death - melody.mp3", "bass": "./music/acclamations/Dan Schutte Mass/Memorial Acclamations/We proclaim your death/audio/mass of christ the saviour - we proclaim your death - bass.mp3", "alto": "./music/acclamations/Dan Schutte Mass/Memorial Acclamations/We proclaim your death/audio/mass of christ the saviour - we proclaim your death - alto.mp3", "sab": "./music/acclamations/Dan Schutte Mass/Memorial Acclamations/We proclaim your death/audio/mass of christ the saviour - we proclaim your death - sab.mp3" }, "https://www.youtube.com/embed/slLLVzWzQWg?si=2LqjV5sjar3PxuSD")
new Acclamation("Mass of Christ the Saviour", "When we eat this bread", "./music/acclamations/Dan Schutte Mass/Memorial Acclamations/When we eat this bread/sheetmusic/Dan Schutte - When We Eat This Bread.pdf", { "piano": "./music/acclamations/Dan Schutte Mass/Memorial Acclamations/When we eat this bread/audio/mass of christ the saviour - when we eat this bread - piano.mp3", "melody": "./music/acclamations/Dan Schutte Mass/Memorial Acclamations/When we eat this bread/audio/mass of christ the saviour - when we eat this bread - melody.mp3", "bass": "./music/acclamations/Dan Schutte Mass/Memorial Acclamations/When we eat this bread/audio/mass of christ the saviour - when we eat this bread - bass.mp3", "alto": "./music/acclamations/Dan Schutte Mass/Memorial Acclamations/When we eat this bread/audio/mass of christ the saviour - when we eat this bread - alto.mp3", "sab": "./music/acclamations/Dan Schutte Mass/Memorial Acclamations/When we eat this bread/audio/mass of christ the saviour - when we eat this bread - sab.mp3" }, "https://www.youtube.com/embed/I-72zONivNQ?si=fvRRp56uvagvTfRm")
new Acclamation("Mass of Christ the Saviour", "Lamb of God", "./music/acclamations/Dan Schutte Mass/Lamb of God/sheetmusic/Dan Schutte - Lamb Of God.pdf", { "SAB": "./music/acclamations/Dan Schutte Mass/Lamb of God/audio/mass of christ the saviour - lamb of god - sab.mp3", "melody": "./music/acclamations/Dan Schutte Mass/Lamb of God/audio/mass of christ the saviour - lamb of god - melody.mp3", "alto": "./music/acclamations/Dan Schutte Mass/Lamb of God/audio/mass of christ the saviour - lamb of god - alto.mp3", "bass": "./music/acclamations/Dan Schutte Mass/Lamb of God/audio/mass of christ the saviour - lamb of god - bass.mp3" }, "https://www.youtube.com/embed/PBuZqtPLcIo?si=0HLxaD3bYyvmlqb8")

new Acclamation("Mass of Creation", "Glory to God", "", "", "https://www.youtube.com/embed/bbHerWk32Vk?si=ys3OGM0_1Exjecv4")
new Acclamation("Mass of Creation", "Holy Holy", "", "", "https://www.youtube.com/embed/2nwTK9YKWWo?si=jE6ilEY5LqOOeh7e")
new Acclamation("Mass of Creation", "We proclaim your death", "", "", "https://www.youtube.com/embed/MaPV39uou1I?si=QPqM_OOPfo3qBqPW")
new Acclamation("Mass of Creation", "When we eat this bread", "", "", "https://www.youtube.com/embed/cBApgcKhJo0?si=V6t0Fou6IH22dmU8")
new Acclamation("Mass of Creation", "Amen", "", "", "https://www.youtube.com/embed/8drMbyPFlPU?si=UrAor9slVmBgzMg5")
new Acclamation("Mass of Creation", "Lamb of God", "", { "satb": "./music/acclamations/mass of creation/lamb of god/audio/mass of creation - lamb of god - satb.mp3", "melody": "./music/acclamations/mass of creation/lamb of god/audio/mass of creation - lamb of god - melody.mp3", "alto": "./music/acclamations/mass of creation/lamb of god/audio/mass of creation - lamb of god - alto.mp3", "tenor": "./music/acclamations/mass of creation/lamb of god/audio/mass of creation - lamb of god - tenor.mp3", "bass": "./music/acclamations/mass of creation/lamb of god/audio/mass of creation - lamb of god - bass.mp3", "piano": "./music/acclamations/mass of creation/lamb of god/audio/mass of creation - lamb of god - piano.mp3" }, "https://www.youtube.com/embed/_KlqHDoGLzE?si=FOKHV82msHsXCsGJ")

new Acclamation("Mass of Hope", "Glory to God (Jugan)", "", { "satb": "./music/acclamations/Mass of Hope/glory to god (jugan)/audio/mass of hope - glory to god (jugan) - satb.mp3", "melody": "./music/acclamations/Mass of Hope/glory to god (jugan)/audio/mass of hope - glory to god (jugan) - melody (chorus).mp3", "alto": "./music/acclamations/Mass of Hope/glory to god (jugan)/audio/mass of hope - glory to god (jugan) - alto (chorus).mp3", "tenor": "./music/acclamations/Mass of Hope/glory to god (jugan)/audio/mass of hope - glory to god (jugan) - tenor (chorus).mp3", "bass": "./music/acclamations/Mass of Hope/glory to god (jugan)/audio/mass of hope - glory to god (jugan) - bass (chorus).mp3" }, "");
new Acclamation("Mass of Hope", "Alleluia", "", { "satb": "./music/acclamations/Mass of Hope/alleluia/audio/mass of hope - alleluia - satb.mp3", "melody": "./music/acclamations/Mass of Hope/alleluia/audio/mass of hope - alleluia - melody.mp3", "alto": "./music/acclamations/Mass of Hope/alleluia/audio/mass of hope - alleluia - alto.mp3", "tenor": "./music/acclamations/Mass of Hope/alleluia/audio/mass of hope - alleluia - tenor.mp3", "bass": "./music/acclamations/Mass of Hope/alleluia/audio/mass of hope - alleluia - bass.mp3", "piano": "./music/acclamations/Mass of Hope/alleluia/audio/mass of hope - alleluia - piano.mp3" }, "https://www.youtube.com/embed/PC8Fl0CAWB8?si=CsDSavSKw_6fwM1f&start=8&end=149")
new Acclamation("Mass of Hope", "Holy holy", "", { "melody": "./music/acclamations/Mass of Hope/holy holy/audio/mass of hope - holy holy - melody.mp3", "piano": "./music/acclamations/Mass of Hope/holy holy/audio/mass of hope - holy holy - piano.mp3" }, "https://www.youtube.com/embed/PC8Fl0CAWB8?si=CsDSavSKw_6fwM1f&start=154&end=244");
new Acclamation("Mass of Hope", "We proclaim your death", "", "", "https://www.youtube.com/embed/PC8Fl0CAWB8?si=CsDSavSKw_6fwM1f&start=245&end=277");
new Acclamation("Mass of Hope", "When we eat this bread", "", { "melody": "./music/acclamations/Mass of Hope/Memorial Acclamations/when we eat this bread/audio/mass of hope - when we eat this bread - melody.mp3", "piano": "./music/acclamations/Mass of Hope/Memorial Acclamations/when we eat this bread/audio/mass of hope - when we eat this bread - piano.mp3" }, "https://www.youtube.com/embed/PC8Fl0CAWB8?si=CsDSavSKw_6fwM1f&start=282&end=330");
new Acclamation("Mass of Hope", "Save us, saviour", "./music/acclamations/Mass of Hope/Memorial Acclamations/Save Us Saviour/sheetmusic/Bernadette Farrell - Save Us, Savior.pdf", "", "https://www.youtube.com/embed/PC8Fl0CAWB8?si=CsDSavSKw_6fwM1f&start=335&end=385");
new Acclamation("Mass of Hope", "Great Amen", "", { "melody": "./music/acclamations/Mass of Hope/great amen/audio/mass of hope - great amen - melody.mp3", "piano": "./music/acclamations/Mass of Hope/great amen/audio/mass of hope - great amen - piano.mp3" }, "https://www.youtube.com/embed/PC8Fl0CAWB8?si=CsDSavSKw_6fwM1f&start=390");
new Acclamation("Mass of Hope", "Lamb of God (Creation)", "", { "satb": "./music/acclamations/mass of creation/lamb of god/audio/mass of creation - lamb of god - satb.mp3", "melody": "./music/acclamations/mass of creation/lamb of god/audio/mass of creation - lamb of god - melody.mp3", "alto": "./music/acclamations/mass of creation/lamb of god/audio/mass of creation - lamb of god - alto.mp3", "tenor": "./music/acclamations/mass of creation/lamb of god/audio/mass of creation - lamb of god - tenor.mp3", "bass": "./music/acclamations/mass of creation/lamb of god/audio/mass of creation - lamb of god - bass.mp3", "piano": "./music/acclamations/mass of creation/lamb of god/audio/mass of creation - lamb of god - piano.mp3" }, "https://www.youtube.com/embed/_KlqHDoGLzE?si=FOKHV82msHsXCsGJ");

new Acclamation("Simple Mass", "Holy holy", "./music/acclamations/Simple Mass/Holy Holy/sheetmusic/Holy Holy (Simple Mass).pdf", { "satb": "./music/acclamations/Simple Mass/Holy Holy/audio/simple mass - holy holy - satb.mp3", "melody": "./music/acclamations/Simple Mass/Holy Holy/audio/simple mass - holy holy - melody.mp3", "alto": "./music/acclamations/Simple Mass/Holy Holy/audio/simple mass - holy holy - alto.mp3", "tenor": "./music/acclamations/Simple Mass/Holy Holy/audio/simple mass - holy holy - tenor.mp3", "bass": "./music/acclamations/Simple Mass/Holy Holy/audio/simple mass - holy holy - bass.mp3", "piano": "./music/acclamations/Simple Mass/Holy Holy/audio/simple mass - holy holy - piano.mp3" }, "")
new Acclamation("Simple Mass", "Lamb of God", "./music/acclamations/Simple Mass/Lamb of God/Lamb of God (Simple Mass).pdf", "", "")

new Acclamation("Celtic Mass", "Gloria", "./music/acclamations/Celtic Mass/Glory to God/sheetmusic/Glory To God (Celtic Liturgy).pdf", { "satb": "./music/acclamations/Celtic Mass/Glory to God/audio/celtic mass - gloria - satb.mp3", "melody": "./music/acclamations/Celtic Mass/Glory to God/audio/celtic mass - gloria - melody.mp3", 'alto': "./music/acclamations/Celtic Mass/Glory to God/audio/celtic mass - gloria - alto.mp3", 'tenor': "./music/acclamations/Celtic Mass/Glory to God/audio/celtic mass - gloria - tenor.mp3", 'bass': "./music/acclamations/Celtic Mass/Glory to God/audio/celtic mass - gloria - bass.mp3" }, "");
new Acclamation("Celtic Mass", "Alleluia", "./music/acclamations/Celtic Mass/Alleluia/sheetmusic/Alleluia (Celtic Liturgy).pdf", "", "https://www.youtube.com/embed/AFvdHcrPhkw?si=V7FLgxX593bN33GH");
new Acclamation("Celtic Mass", "Holy Holy", "./music/acclamations/Celtic Mass/Holy Holy/sheetmusic/Holy, Holy, Holy (Celtic Liturgy).pdf", { "satb": "./music/acclamations/Celtic Mass/Holy Holy/audio/celtic mass - holy holy - satb.mp3", "melody": "./music/acclamations/Celtic Mass/Holy Holy/audio/celtic mass - holy holy - melody.mp3", 'alto': "./music/acclamations/Celtic Mass/Holy Holy/audio/celtic mass - holy holy - alto.mp3", 'tenor': "./music/acclamations/Celtic Mass/Holy Holy/audio/celtic mass - holy holy - tenor.mp3", 'bass': "./music/acclamations/Celtic Mass/Holy Holy/audio/celtic mass - holy holy - bass.mp3", 'piano': "./music/acclamations/Celtic Mass/Holy Holy/audio/celtic mass - holy holy - piano.mp3" }, "");
new Acclamation("Celtic Mass", "Memorial Acclamation", "./sheetMusic/acclamations/Celtic Mass/Memorial Acclamation/Memorial Acclamations (Celtic Liturgy).pdf", "", "");
new Acclamation("Celtic Mass", "Lamb of God", "./music/acclamations/Celtic Mass/Lamb of God/sheetmusic/Lamb Of God (Celtic Liturgy).pdf", "", "https://www.youtube.com/embed/rW6qeHqQvOw?si=FuIo9pu-Dmm8NtlC");

new Acclamation("Anderson Mass", "Gloria", "./music/acclamations/Anderson/sheetmusic/Gloria (Anderson) - melody.pdf", "", "")

new Acclamation("Belmont/Sussex Mass", "Gloria", "", { "Melody": "./music/acclamations/Belmont,Sussex/Gloria/audio/Belmont Gloria - melody.mp3" }, "https://www.youtube.com/embed/XquMG_l0JbQ?si=3AZKv4p3bBagA9r6")
new Acclamation("Belmont/Sussex Mass", "Belmont Alleluia", "", { "SATB": "./music/acclamations/Belmont,Sussex/Belmont Alleluia/Belmont Alleluia - SATB.mp3", "Melody": "./music/acclamations/Belmont,Sussex/Belmont Alleluia/Belmont Alleluia - Melody.mp3", "Alto": "./music/acclamations/Belmont,Sussex/Belmont Alleluia/Belmont Alleluia - Alto.mp3", "Tenor": "./music/acclamations/Belmont,Sussex/Belmont Alleluia/Belmont Alleluia - Tenor.mp3", "Bass": "./music/acclamations/Belmont,Sussex/Belmont Alleluia/Belmont Alleluia - Bass.mp3", "Descant": "./music/acclamations/Belmont,Sussex/Belmont Alleluia/Belmont Alleluia - Descant.mp3" }, "https://www.youtube.com/embed/a5yXFPRpDMY?si=vwYq3xFpxdWeBKv3")
new Acclamation("Belmont/Sussex Mass", "Plainchant Alleluia", "", "", "https://www.youtube.com/embed/QQJk26zg1cc?si=14gTMMZP5oDQdwDY")
new Acclamation("Belmont/Sussex Mass", "Holy Holy", "", { "SATB": "./music/acclamations/Belmont,Sussex/Holy Holy/audio/Sussex Holy Holy - SATB.mp3", "Melody": "./music/acclamations/Belmont,Sussex/Holy Holy/audio/Sussex Holy Holy - Melody.mp3", "Alto": "./music/acclamations/Belmont,Sussex/Holy Holy/audio/Sussex Holy Holy - Alto.mp3", "Tenor": "./music/acclamations/Belmont,Sussex/Holy Holy/audio/Sussex Holy Holy - Tenor.mp3", "Bass": "./music/acclamations/Belmont,Sussex/Holy Holy/audio/Sussex Holy Holy - Bass.mp3", "Piano": "./music/acclamations/Belmont,Sussex/Holy Holy/audio/Sussex Holy Holy - Piano.mp3" })
new Acclamation("Belmont/Sussex Mass", "Lamb of God - Matt Maher", "", { "SATB": "./music/acclamations/Belmont,Sussex/Lamb of God/audio/Matt Maher Lamb of God - SATB.mp3", "Cantor": "./music/acclamations/Belmont,Sussex/Lamb of God/audio/Matt Maher Lamb of God - Cantor.mp3", "Echo": "./music/acclamations/Belmont,Sussex/Lamb of God/audio/Matt Maher Lamb of God - Echo.mp3", "Harmony_1": "./music/acclamations/Belmont,Sussex/Lamb of God/audio/Matt Maher Lamb of God - Harmony1.mp3", "Harmony_2": "./music/acclamations/Belmont,Sussex/Lamb of God/audio/Matt Maher Lamb of God - Harmony2.mp3" }, "https://www.youtube.com/embed/5YaB9Jcmxng?si=wnBz2epVCSn-QHpQ");

new AcclamationSetting("Mass of Christ the Saviour", "Dan Schutte", "Mass of Christ the Saviour")
new AcclamationSetting("Mass of Creation", "Marty Haugen", "Mass of Creation")
new AcclamationSetting("Mass of Hope", "Bernadette Farrell", "Mass of Hope")
new AcclamationSetting("Simple Mass", "unknown", "Simple Mass")
new AcclamationSetting("Celtic Mass", "Christopher Walker", "Celtic Mass")
new AcclamationSetting("Anderson Mass", "Mike Anderson", "Anderson Mass")
new AcclamationSetting("Belmont/Sussex Mass", "Walker,Dean,Maher", "Belmont/Sussex Mass")

for (let index = 0; index < allAcclamationSettings.length; index++) {
    const element = document.querySelectorAll(".acclamations h4")[index];
    element.textContent = allAcclamationSettings[index].massTitle;
}

for (let index = 0; index < allAcclamationSettings.length; index++) {
    const element = document.querySelectorAll(".acclamations h6")[index];
    element.textContent = allAcclamationSettings[index].composer;
}
// const extra = new Hymn("Taste & See", "Sheet", "./music/hymns/Taste and See/sheetmusic/Taste & See (chords & lyrics).pdf", { "satb": "./music/hymns/Taste and See/audio/Taste & See - SATB.mp3", "melody": "./music/hymns/Taste and See/audio/Taste & See - Melody.mp3", "alto": "./music/hymns/Taste and See/audio/Taste & See - Alto.mp3", "tenor": "./music/hymns/Taste and See/audio/Taste & See - Tenor.mp3", "bass": "./music/hymns/Taste and See/audio/Taste & See - Bass.mp3", "piano": "./music/hymns/Taste and See/audio/Taste & See - Piano.mp3" }, "https://www.youtube.com/embed/cRHOCB0Th0M?si=8tmszbX8vsjWCobF","", { "Refrain 1": "./music/hymns/Taste and See/sheetmusic/Refrain 1 - SATB.jpg", "Refrain 2": "./music/hymns/Taste and See/sheetmusic/Refrain 2 - SATB.jpg", "Refrain 3": "./music/hymns/Taste and See/sheetmusic/Refrain 3 - SATB.jpg", "Refrain 4": "./music/hymns/Taste and See/sheetmusic/Refrain 4 - SATB.jpg" }, { "Timer": 32, "ImgOrder": [1, 2, 1, 3, 1, 4, 1] }) //Timer should be 32
// const extra2 = new Hymn("How great is our God", "Sheet", { "Chords": "./music/hymns/How great is our god/sheetmusic/How Great Is Our God - Chords.pdf" }, "", "", "", "", { "Timer": 50 })

new Hymn("10,000 reasons", "sheet", "./music/hymns/10,000 Reasons/sheetmusic/10,000 Reasons (Bless The Lord) (G) - sheet music.pdf", "", "https://www.youtube.com/embed/XtwIT8JjddM?si=nEiKqySIOsHt8SG_")
new Hymn("A hymn of glory let us sing!", "sheet", "", "", "https://www.youtube.com/embed/fWLdhI9zZbs?si=s5xONlEFIr-KQDbp")
new Hymn("A new commandment", 920, "", "", "https://www.youtube.com/embed/aqM2Ujl7Aas?si=GyuGykvyaGV3dFZI");
new Hymn("Abide with me", 907, "", "", "https://www.youtube.com/embed/zf12lQnKlGk?si=FbBC6mn29tMilxZ5")
new Hymn("Agnus Dei", "Sheet", "", "", "https://www.youtube.com/embed/alJOStsdw3s?si=Up00Z6VF9MudyOdy")
new Hymn("All are welcome", 458, "", "", "https://www.youtube.com/embed/GlnVLP0qFEo?si=ndG5RjVx8SuVLSNs")
new Hymn("All creatures of our God & King", 694, "", "", "https://www.youtube.com/embed/MUZD0hgtSgE?si=mh3_Ij7UkrFV1cdZ")
new Hymn("All glory laud and honour", 229, "", "", "https://www.youtube.com/embed/eBfJyjDolwA?si=krjAwgqp2jbrq7UH")
new Hymn("All my hope on God is founded", 959, "", "", "https://www.youtube.com/embed/YvpXiDQZNWg?si=QUf-NnCOGLoAvQ_9")
new Hymn("All people that on earth do dwell", 466, "", "", "https://www.youtube.com/embed/xRklkCklycU?si=gb9Wv9eOr93r2eI1")
new Hymn("All that I am", 600, "", "", "https://www.youtube.com/embed/AySM36XeEgc?si=13R1KC5qvEAZT7Bv");

new Hymn("All things bright and beautiful", 685, "", "", "https://www.youtube.com/embed/J22y9QRFuqM?si=jBBPLSLf-QiXmGFs")
new Hymn("Alleluia, Alleluia, give thanks", 268, "", "", "https://www.youtube.com/embed/I53k-dlUPx4?si=9z0O4UjI4ZWn2bVo");
new Hymn("Alleluia, sing to Jesus", 644, "", "", "https://www.youtube.com/embed/UJDWFYIkBns?si=FjlGK0j-FEm0vRXU");
new Hymn("Amazing Grace", 846, "", "", "https://www.youtube.com/embed/HsCp5LG_zNE?si=SVRmh5evJYOhTVy8");
new Hymn("An upper room", 248, "", "", "https://www.youtube.com/embed/KZ2iohk3CJw?si=E-CD-YELABrUw8Jk")
new Hymn("Angels we have heard in heaven", 130, "", "", "https://youtu.be/kYVoAKvDsLU?si=Zl6tIFdMXL9eIlIk&t=14")
new Hymn("Away in a manger", 137, "", "", "https://www.youtube.com/embed/pbQpEdwGEXo?si=dIUAVhZPWvCh3R6i");
new Hymn("As I kneel before you", 360, "", "", "https://www.youtube.com/embed/BYv6E9xnJ1U?si=W5qvVIl1dVdmlVEA");
new Hymn("As the deer longs", 214, "", "", "https://www.youtube.com/embed/oENImc-U1dc?si=29REO6eWepKuJCVY")
new Hymn("As with gladness men of old", 166, "", "", "https://www.youtube.com/embed/y-TplMYH0Ko?si=abx_LTDZfoet_c44");
new Hymn("At the lamb's high feast", 269, "", "", "https://www.youtube.com/embed/XklMKDpm8kk?si=EP3BSMl2nRpv8jY0");
new Hymn("At the name of Jesus", 762, "", "", "https://www.youtube.com/embed/_7w-tDjlpgk?si=3Qk7NpB35c6_TRa4");
new Hymn("Be still and know I am with you", 968, "", "", "https://www.youtube.com/embed/isKxnOGes9k?si=OcPSGnwICZTyc9dW");
new Hymn("Be still for the presence of the Lord", 720, "", "", "https://www.youtube.com/embed/2-xp3v3d0dQ?si=iXQswQmsOQEGJa6a");
new Hymn("Be thou my vision", 970, "", "", "https://www.youtube.com/embed/aTKoZZL8XRQ?si=ZqaqqxpVc38IscsA");
new Hymn("Because the Lord is my shepherd", 948, "", "", "https://www.youtube.com/embed/o1oTLkhE9qM?si=R1z1YPrwcNoGnYGG")
new Hymn("Bethlehem of noblest cities", 167, "", "", "https://www.youtube.com/embed/rlbmmn9uOLg?si=H0LS3ygSKcTXnlA6")
new Hymn("Bless the Lord, my soul", 813, "", "", "https://www.youtube.com/embed/3y_2ZStGV58?si=JoCK3Ay47AX9uGpT");
new Hymn("Blessed virgin mother", 361, "", { "piano": "./music/hymns/blessed virgin mother/audio/blessed virgin mother - piano.mp3" }, "");
new Hymn("Blest are you, Lord", 603, "", "", "https://www.youtube.com/embed/tsGr49LpuGI?si=p4yTl1Xy_chXtTgN");
new Hymn("Bread of life", 631, "", "", "https://www.youtube.com/embed/iYKxMAn3Kfo?si=Fei0At7L0HqudqQ3");
new Hymn("Breathe on me, Breath of God", 302, "", "", "https://www.youtube.com/embed/vzQo2p5LGkA?si=Rmp9LEeAMoc1d4L4")
new Hymn("Bring flowers of the Rarest", "CFE " + 101, "", "", "https://www.youtube.com/embed/fLZm5iJndW0?si=oBWH3TfrUVEdkbvd")
new Hymn("Brother sister let me serve you", 924, "", "", "https://www.youtube.com/embed/ohy-vGSbkx8?si=yeEMWpxBWu_J93AO")
new Hymn("Centre of my life", 423, "", "", "https://www.youtube.com/embed/B5Zo548rT8o?si=RS5kEu3QkdFq6otW")
new Hymn("Christ be beside me", 910, "", "", "https://www.youtube.com/embed/KNkWoy5uVh8?si=38stRqmtz_7Bswpd")
new Hymn("Christ be our light", 883, "./music/hymns/Christ be our light/sheetmusic/Christ Be Our Light.pdf", "", "https://www.youtube.com/embed/kt3Qc04ulOM?si=ACm00WhsjdIdZRMB");
new Hymn("Christ is made the sure foundation", 456, "", "", "https://www.youtube.com/embed/RPq0CwbwkqI?si=CPEIF1QlGumNhQfx", ["Christ is made the sure foundation, Christ the head and cornerstone, chosen of the Lord, and precious, binding all the church in one, holy Zion's help forever, and her confidence alone.", "All that dedicated city, dearly loved of God on high, in exultant jubilation pours perpetual melody, God the One in Three adoring in glad hymns eternally.", "To this temple, where we call You, come, O Lord of Hosts, today; with accustomed loving kindness, hear Your servants as they pray; and Your fullest benediction shed within its walls alway.", "Grant, we pray, to all Your servants what they ask of You to gain, what they gain from You, forever with the blessed to retain, and hereafter in Your glory evermore with You to reign.", "Praise and honor to the Father, praise and honor to the Son, praise and honor to the Spirit, ever Three, and ever One, consubstantial, coeternal, while unending ages run."])
new Hymn("Christ is our King", 325, "", "", "https://www.youtube.com/embed/SBdD_fSHNUM?si=PVRoDFeOOJoBpHRp")
new Hymn("Come down O love divine", 303, "", "", "https://www.youtube.com/embed/8qYyql13u2M?si=tDEIWYOONNacjOAF")
new Hymn("Come to the manger", 139, "", "", "https://www.youtube.com/embed/8NUsAUORDIY?si=0Ps99tuKwY4Wgryv")
new Hymn("Come to the river", "sheet", "", "", "https://www.youtube.com/embed/JdMVQksOy6w?si=DkVs-oV-Urc36Ahk");
new Hymn("Crown him with many crowns", 321, "", "", "https://www.youtube.com/embed/V0F-kXSwJVM?si=7xYPegtLzhWFcTsC");
new Hymn("Daily, daily sing to Mary", 353, "", "", "https://www.youtube.com/embed/Xwkca-3GiM4?si=UE2_gA3FfHCirCC0");
new Hymn("Dear Lord and Father of mankind", 934, "", "", "https://www.youtube.com/embed/esmn8kNV-S4?si=KvwHeScuoaG6hIEU");
new Hymn("Ding Dong! Merrily on high", 153, "", "", "https://www.youtube.com/embed/YUSz2UnPhfU?si=1BUnuOEDH4XyUz9j")
new Hymn("Do not be afraid", 972, "", "", "https://www.youtube.com/embed/v2rO0LhSWJ0?si=FQY4vdhRmNNUhdrf");
new Hymn("Eat this bread", 633, "", "", "https://www.youtube.com/embed/xDqk-DMS4Mk?si=M9YELT4AiVVbCZJF")
new Hymn("Eternal Father, strong to save", 963, "", "", "https://www.youtube.com/embed/7VrraIIjabo?si=nuwA52iq9beMhqOz");
new Hymn("Eye has not seen", 792, "", "", "https://www.youtube.com/embed/rRyOS0nZr7s?si=2Qi2O7M2_kVzsgMc")
new Hymn("Faith of our fathers", 837, "", "", "https://www.youtube.com/embed/Ay9EcTD2gzs?si=eXhqhUpXwqsoHxQT")
new Hymn("Father, hear the prayer we offer", 933, "", "", "https://www.youtube.com/embed/CFoactKMJHQ?si=3GTMaEN0qPhZZCom")
new Hymn("Father, I place into your hands", 971, "", "", "https://www.youtube.com/embed/zBfRNrvvUfc?si=h6RYtmp33PcqireD")
new Hymn("Father in my life I see", 317, "", "", "https://www.youtube.com/embed/xmOYs2vS3RE?si=ZFAs6rUdVoIXiP74")
new Hymn("Fight the good fight", 860, "", "", "https://www.youtube.com/embed/YppcFC8mxKM?si=KSYOrbld0nXJNYtb")
new Hymn("Follow me, follow me", 863, "", "", "https://www.youtube.com/embed/fzkP3jy8BEM?si=f4M8NvoxXceQJcbr");
new Hymn("For all the saints", 371, "", "", "https://www.youtube.com/embed/4oH4MujfUFw?si=YmzoVg4NAViggZEY");
new Hymn("For the beauty of the Earth", 726 + "(166)", "", "", "https://www.youtube.com/embed/O9wt2BYM2lo?si=vANAJNfHG3RmXCHa")
new Hymn("For the healing of the nations", 886, "", "", "https://www.youtube.com/embed/IJeOMZoyLKs?si=2ps0VYdTDTeUDrih")
new Hymn("Freely, freely", 849, "", "", "https://www.youtube.com/embed/BS1ndKgU36I?si=WxQ_TqVhrJyE184Q");
new Hymn("Gather us in", 475, "", "", "https://www.youtube.com/embed/HuLORIyEet4?si=_nhhj7WvmOj5ojiM");
new Hymn("Gifts of bread & wine", 643, "", "", "https://www.youtube.com/embed/c-AussFcZws?si=mjMWSMWt-20tjcA_");
new Hymn("Glory be to Jesus", 750, "", "", "https://www.youtube.com/embed/FJUY1Cw5shw?si=bDNnlRLZHYf3zpGp")
new Hymn("God has chosen me", "sheet", "./music/hymns/god has chosen me/sheetmusic/God Has Chosen Me.pdf", { "melody": "./music/hymns/god has chosen me/audio/god has chosen me - melody.mp3", "alto": "./music/hymns/god has chosen me/audio/god has chosen me - alto.mp3", "tenor": "./music/hymns/god has chosen me/audio/god has chosen me - tenor.mp3", "bass": "./music/hymns/god has chosen me/audio/god has chosen me - bass.mp3", "satb": "./music/hymns/god has chosen me/audio/god has chosen me - satb.mp3" }, "https://www.youtube.com/embed/587oCGpfRZ0?si=rWjSujvVU5MIzTpa")
new Hymn("God is love, his the care", 794, "", "", "https://www.youtube.com/embed/poj6FN8wA1Q?si=qKQc0gaFUsE1dtUt")
new Hymn("God of mercy and compassion", 840, "", "", "https://www.youtube.com/embed/dd8ddCFmyNc?si=pnH9I7ukeenS1we3");
new Hymn("Godhead here in hiding", 660, "", "", "https://www.youtube.com/embed/cqHIf5DYF2c?si=C84lGCj3tZZlXQ-4");
new Hymn("Go tell it on the mountain", 164, "", "", "https://www.youtube.com/embed/14WM2MKulGk?si=KIJ6M24mZ6qwfANg")
new Hymn("Guide me O thou great redeemer", 960, "", "", "https://www.youtube.com/embed/M7h26Ev_eLQ?si=UmMJvTYTCLGqLkHm")
new Hymn("Hail Queen of heaven", 356, "", "", "https://www.youtube.com/embed/xfkPTmry3zI?si=SkUYW9G4hlpippRf");
new Hymn("Hail Redeemer King divine", 320, "", "", "https://www.youtube.com/embed/DJpcPr09O60?si=jR2LHdFjeLxHYGwY")
new Hymn("Hail to the Lord's annointed", 102, "", "", "https://www.youtube.com/embed/EkrepBvrLI4?si=-QRATtEu2Te8oD_E")
new Hymn("Hark! a herald voice is calling", 92, "", "", "https://www.youtube.com/embed/laIuZ3wc9zE?si=QBDsrXVD9OIiicFe")
new Hymn("Hark the Herald Angels Sing", 155, "", "", "https://www.youtube.com/embed/9Bwn0k0k8xI?si=vilS4HDunUKoLrlC");
new Hymn("He is Lord", 761, "", "", "https://www.youtube.com/embed/BrJEATD5jq8?si=eTy6aYtchC80fY_g", ["He is Lord, he is Lord. He is risen from the dead and he is Lord. Ev’ry knee shall bow, ev’ry tongue confess that Jesus Christ is Lord.", "He is King, he is King. He is risen from the dead and he is King. Ev’ry knee shall bow, ev’ry tongue confess that Jesus Christ is King.", "He is love, he is love. He is risen from the dead and he is love. Ev’ry knee shall bow, ev’ry tongue confess that Jesus Christ is love."]);
new Hymn("He is risen, tell the story", 276, "", "", "https://www.youtube.com/embed/i3jPtFOANBY?si=hIaScfCO4O3jgTpt")
new Hymn("He who would valiant be", 862, "", "", "https://www.youtube.com/embed/AD7W92d4jmE?si=t6gu0qjlx4gG3Het")
new Hymn("Here I am, Lord", 865, "", "", "https://www.youtube.com/embed/_sCkT5cLWCM?si=yLtHCX7cK0RJ4Hzq");
new Hymn("Here we bring you", "Sheet", "./music/hymns/here we bring you/sheetmusic/Here We Bring You.pdf", { "piano": "./music/hymns/here we bring you/audio/here we bring you - piano.mp3" }, "");
new Hymn("Hills of the North Rejoice", 983, "", "", "https://www.youtube.com/embed/ivgSpDaLyEo?si=AmRD-0s-NKL2QB_n")
new Hymn("Holy Forever", "n/a", "", "", "https://www.youtube.com/embed/VhdAZ2aQtBk?si=EFlxlkTKBo3aAkd0")
new Hymn("Holy holy holy, Lord God almighty", 468, "", "", "https://www.youtube.com/embed/2D4gg03f0DM?si=rKbTQbXM7fIgd9qh")
new Hymn("Holy holy holy, Lord God almighty (Agnus Dei)", "", "", "", "https://www.youtube.com/embed/UWndDW_271g?si=06sYstfg-GFnGu4n")
new Hymn("Holy is his name", 339, "", "", "https://www.youtube.com/embed/uILEUS4fyQg?si=mMs3PRADRaNuBI2s")
new Hymn("Holy light on earth's horizon", 328, "", "", "https://www.youtube.com/embed/ZpKBnD8f4mc?si=9mjXKM5HJhWJTUOk")
new Hymn("Holy Spirit, Lord of Light", 301, "", "", "https://www.youtube.com/embed/hC5_ZzZV4oM?si=5WvF3hm6TLutm_Gb")
new Hymn("Holy virgin by God's decree", 366, "", "", "https://www.youtube.com/embed/aJZhYBXse2g?si=j7DLVkqiusbcid97");
new Hymn("Hosea (Come back to me)", 842, "", "", "https://www.youtube.com/embed/i1ntir3qgdY?si=p3aFA_z5k_semATg");
new Hymn("I am the bread of life", 629, "", "", "https://www.youtube.com/embed/gld-gKKqdSE?si=GRIotmHqH983Oh-D")
new Hymn("I heard the voice of Jesus say", 795, "", "", "https://www.youtube.com/embed/Kh4XxlWZhMs?si=xmfUNd4cYzk_fRjQ");
new Hymn("I vow to thee my country", "", "", "", "https://www.youtube.com/embed/hY9mtoKNeas?si=5Pk8fN_aiqk894Ok")
new Hymn("I will be with you", 866, "", "", "https://www.youtube.com/embed/RL0CBsiXXl0?si=WrdvI2zJnnygDiHS");
new Hymn("I'll sing a hymn to Mary", 355, "", "", "https://www.youtube.com/embed/SB3Rc2gXGH8?si=-pVYf2yLsbBscT0e", ["I’ll sing a hymn to Mary, the Mother of my God, the Virgin of all virgins, of David’s royal blood. O teach me, Holy Mary, a loving song to frame, O may I imitate thee And magnify God’s name.", "O noble Tower of David, of gold and ivory, the Ark of God’s own promise, the gate of heav’n to me; to live, and not to love thee, would fill my soul with shame; O may I imitate thee And magnify God’s name.", "The Saints are high in glory, with golden crowns so bright; but brighter far is Mary, upon her throne of light O that which God did give thee, let mortal ne’er disclaim; O may I imitate thee and magnify God’s name.", "But in the crown of Mary, there lies a wondrous gem, as Queen of all the Angels, which Mary shares with them: no sin hath e’er defiled thee, so doth our faith proclaim; O may I imitate thee and magnify God’s name."]);
new Hymn("Immaculate Mary", 365, "", "", "https://www.youtube.com/embed/PcrFbTixYAA?si=HF43bqSi82D-OVlV");
new Hymn("Immortal, invisible", 725, "", "", "https://www.youtube.com/embed/lmefJS09fKE?si=5cKzvl1vDm-9QeNn")
new Hymn("In bread we bring you, Lord", 609, "", "", "https://www.youtube.com/embed/OrtI_rEcGHI?si=THvVL9iuFqs-eFbk");
new Hymn("In Christ alone", "Sheet", "./music/hymns/In Christ alone/sheetmusic/In Christ Alone (D).pdf", "", "https://www.youtube.com/embed/E-H-rh1rZog?si=nbkYf_N4Yz8OaTAV")
new Hymn("In the bleak mid-winter", 144, "", "", "https://www.youtube.com/embed/cBCYZ9jIJkI?si=7IfiGM2MqBrA1q6t");
new Hymn("In the Breaking of the Bread", 624, "", "", "https://www.youtube.com/embed/0H8CPadsVco?si=TEfbe6JW7aAJ_ZVA");
new Hymn("Infant Holy, Infant lowly", 138, "", { "satb": "./music/hymns/infant holy, infant lowly/audio/infant holy, infant lowly - satb.mp3", "melody": "./music/hymns/infant holy, infant lowly/audio/infant holy, infant lowly - melody.mp3", "alto": "./music/hymns/infant holy, infant lowly/audio/infant holy, infant lowly - alto.mp3", "tenor": "./music/hymns/infant holy, infant lowly/audio/infant holy, infant lowly - tenor.mp3", "bass": "./music/hymns/infant holy, infant lowly/audio/infant holy, infant lowly - bass.mp3" }, "https://www.youtube.com/embed/kFQMDG1j9JQ?si=SB72UyZyoQFlbOMN");
new Hymn("It came upon the midnight clear", 135, "", "", "https://www.youtube.com/embed/hx7LJZIXXJo?si=7a3g6ieIB0AZB4MY&start=6&end=129");
new Hymn("Jerusalem", "", "", "", "https://www.youtube.com/embed/KuSJFx6tuZ0?si=D81QimGli0IL0nxJ")
new Hymn("Jesu, Jesu, fill us with your love", "241", "", "", "https://www.youtube.com/embed/qSuTmW1t8zs?si=8wlA7-6bowt5zX6q")
new Hymn("Jesus Christ is risen today", 267, "", "", "https://www.youtube.com/embed/PcTP3Pj6Smo?si=03FAkYgNIr1pRB2e")
new Hymn("Jesus my Lord, my God, my all", 913, "", "", "https://www.youtube.com/embed/i_UuN6FC1_I?si=pU2Lcud95UXyguZ_")
new Hymn("Joy to the world", 156, "", "", "https://www.youtube.com/embed/TX6ThHbts5Y?si=soyP3rXavIWKvChW");
new Hymn("Lay your hands", 432, "", "", "https://www.youtube.com/embed/q5UvY7itnn8?si=tRTETqvYEvcjjvSg");
new Hymn("Lead us, heavenly father", 315, "", "", "https://www.youtube.com/embed/JYB2YEuKTLg?si=LSjAqn9RViSsTBHZ");
new Hymn("Let all mortal flesh", 607, "", "", "https://www.youtube.com/embed/Q8ByNT1m8V4?si=OzHMKVvcofhokhs0");
new Hymn("Laudate Dominum", 698, "", "", "https://www.youtube.com/embed/N-A5VL37DGY?si=LLDn5VU97RwY4TyG")
new Hymn("Laudate Dominum2", 730, "", "", "https://www.youtube.com/embed/JXWFKSPCJ-4?si=SxZ8L0LVtC1kMoD3")
new Hymn("Lead kindly light", 961, "", "", "https://www.youtube.com/embed/8fNjEgbsNmI?si=y1lmr0W-B810vtiZ")
new Hymn("Like a sea without a shore", 84, "", "", "https://www.youtube.com/embed/vz9b4_P_PNs?si=W1u-nI90xKVbQhFQ")
new Hymn("Living Lord", 772, "", "", "https://www.youtube.com/embed/QA_g98O42Q4?si=gN2wLtm1K_HrDzUL")
new Hymn("Lo, he comes with clouds descending", 109, "", "", "https://youtu.be/w98-VuKi-4Q?si=O-RQtmY66sDGyQ_H")
new Hymn("Long ago prophets knew", 116, "", "", "https://www.youtube.com/embed/OeLA1LhqFA4?si=Y_jd5YhNoRzLi9ae");
new Hymn("Lord for tomorrow and its needs", 940, "", "", "https://www.youtube.com/embed/yBaDH1jHWI4?si=1XE-kKbuSTed_yK_")
new Hymn("Lord of all hopefulness", 969, "", "", "https://www.youtube.com/embed/fxEuqZ_4iI0?si=vxAYvDdp-QoMbhzO");
new Hymn("Lord of Creation, to you be all praise", 869, "", "", "https://www.youtube.com/embed/dHEfi5TKezY?si=XoSYldQ4HqqQlguW")
new Hymn("Love divine, all loves excelling", 801, "", "", "https://www.youtube.com/embed/cu5zgfKMbAU?si=zNiaaCx1SNydoh4F");
new Hymn("Magnificat", "Sheet", "", "", "https://www.youtube.com/embed/FSYVdlxfpUY?si=D32iUcckKCBcYK6Q", ["My soul glorifies the Lord, my spirit rejoices. My God forever he will be, bless his holy name.", "He looks upon me his servant, looks on me in my lowliness. He works marvels for me, Hence forth all ages call me blessed, Call me blessed.", "He scatters the proud hearted, casts the mighty from their thrones. His mighty arm before me, In strength he raises the lowly, raises the lowly.", "He fills the starving with plenty, but empty sends the rich away. From age to age his mercy, The mercy promised us forever, promised forever."])
new Hymn("Make me a channel of your peace", 898, "", "", "https://www.youtube.com/embed/C8QYMvsp7VI?si=Jpymro5PI9Jj33jb")
new Hymn("Mary immaculate, star of the morning", 363, "", "", "https://www.youtube.com/embed/S3-ZL66lwmc?si=VZrkx1go1x1MRd1C")
new Hymn("Might to save", '---', "", "", "https://www.youtube.com/embed/GEAcs2B-kNc?si=KcBUIZ1HYKwpUPw6")
new Hymn("My God accept my heart this day", 872, "", "", "https://www.youtube.com/embed/1O1lrg22__E?si=_WgGRmefs7VgG-C-")
new Hymn("My God loves me", 499 + "(CFE)", "", "", "https://www.youtube.com/embed/ht7lnPyzOdY?si=HJZMTE13CCOpT_3e&start=16")
new Hymn("My song is love unknown", 752, "", "", "https://www.youtube.com/embed/Nv2bipRf1xo?si=EULjdoDQMr-asu6d");
new Hymn("My soul proclaims you, mighty God", 340 + ' (' + 846 + ')', "", "", "https://www.youtube.com/embed/j7wIiuSBmSw?si=15WfGIlp3IQiWJsR")
new Hymn("Now let your servant go in peace", 177, "", "", "https://youtu.be/BrCv5qcfoz8?si=sPl12o5Nsk6qoe9G")
new Hymn("Now the green blade riseth", 278, "", "", "https://www.youtube.com/embed/t_-6-VKu8SM?si=lhMNDR8p0egeFFeM")
new Hymn("O bread of heaven", 662, "", "", "https://www.youtube.com/embed/rJvy4FbqJXY?si=Kq_cDr2usbnT0adV");
new Hymn("O Come all ye faithful", 159, "", "", "https://www.youtube.com/embed/8ZYZEr3JtZY?si=ZRXVkFmw8cKqnLO1");
new Hymn("O come and mourn with me awhile", 226, "", "", "https://www.youtube.com/embed/1UdhDyrKU8s?si=SeGnOPoVv7M6mA4n")
new Hymn("O come o come Emmanuel", 112, "", "", "https://www.youtube.com/embed/kKu0or0t8Uw?si=jnaJVa0r0dCIFHE0")
new Hymn("O God, our help in ages past", 955, "", "", "https://www.youtube.com/embed/9USHRbF5vbw?si=JVlRT-iodda8kmt0");
new Hymn("O God you search me", 779, "", "", "https://www.youtube.com/embed/PuKwXVWdyEs?si=_GhYqdnASsZtXxXV");
new Hymn("O Jesus Christ remember", 982, "", "", "https://www.youtube.com/embed/AomWml9x4DQ?si=utPixDpoaWZm-uGy")
new Hymn("O lady, full of God's own grace", "1031", "", "", "https://www.youtube.com/embed/V2HW50l46fo?si=GxFnbCyFOqbDFbwk");
new Hymn("O let all who thirst", 408, "", "", "https://www.youtube.com/embed/MwG6PCWnih0?si=qltwXx5awggq5kJp");
new Hymn("O little town of Bethlehem", 127, "", "", "https://www.youtube.com/embed/bIXQEVUNNjE?si=K4ExJw2kZT7YvXJX")
new Hymn("O Lord hear my prayer", 929, "", "", "https://www.youtube.com/embed/npjgYMt2pHc?si=rgQ2VlIwKSI-j7bi")
new Hymn("O Lord my God", 721, "", "", "https://www.youtube.com/embed/i6cuVLzUVKY?si=7p65giWxScRq43UW")
new Hymn("O Mary Conceived In The Grace Of Your Son", 354, "", { "piano": "./music/hymns/o mary conceived in the grace of your son/audio/o mary conceived in the grace of your son - piano.mp3" }, "");
new Hymn("O Mother Blest", 364, "", "", "https://www.youtube.com/embed/Nb7PchC-p04?si=N_d9mCYKGQG5nhst");
new Hymn("O perfect love", 415, "", "", "https://www.youtube.com/embed/4yES4SU4tQ0?si=gJlBDAkeHIudjT0k")
new Hymn("O purest of creatures", 347, "", "", "https://www.youtube.com/embed/NFBb5g2tXgk?si=j58XTHjmY4JXkuFm");
new Hymn("O Sacred Head", 237, "", "", "https://www.youtube.com/embed/wcrS8rFWMXQ?si=Uw6btV7cUilLklLm")
new Hymn("O Sacred Heart", 799, "", "", "https://www.youtube.com/embed/zZwEZpx0x1A?si=e58KWuaRhnzNygB7")
new Hymn("O the love of my Lord is the essence", 967, "", "", "https://www.youtube.com/embed/xQyEHQhnBI0?si=Q4qKc4kV-yFQub8w")
new Hymn("O the word of my Lord", 979, "", "", "https://www.youtube.com/embed/S7wrUFmTvxk?si=-RcJSWyv84SoBGZc")
new Hymn("O Worship the King", 683, "", "", "https://www.youtube.com/embed/25mleGwF1QM?si=rHAF34l7XMI8cpMh")
new Hymn("Of the glorious body telling", 247, "", "", "https://www.youtube.com/embed/9nVBNxfJ-oA?si=nOVzHJhwpwvkZRD3")
new Hymn("On Christmas night all Christians sing", 134, "", "", "https://www.youtube.com/embed/wxaLyJ5G4zM?si=ntSZgM5_fK_rTuF-");
new Hymn("On Jordan's bank", 94, "", "", "https://www.youtube.com/embed/OVHkMWwnGWk?si=jIJKo6aQAzqYlVFL")
new Hymn("One Bread, One Body", 832, "", "", "https://www.youtube.com/embed/WHAu3fLF7NI?si=Dfu0x8PsljIxRoY0");
new Hymn("Once in royal David's city", 128, "", "", "https://www.youtube.com/embed/PtiCLJvyePw?si=TeMsFVrdT232gYs2");
new Hymn("Our God reigns", 768, "", "", "https://www.youtube.com/embed/QPq1Gf6SNPU?si=Kic5wI-7VpL_G7HC");
new Hymn("Out of Darkness", 835, "", "", "https://www.youtube.com/embed/OtYYe5GE1-8?si=Km08vY2zzowKpLxt")
new Hymn("Praise my soul the King of Heaven", 807, "", "", "https://www.youtube.com/embed/wB33ANHrRNQ?si=JytOncTWfvO4xlbH");
new Hymn("Praise to the holiest in the height", 788, "", "", "https://www.youtube.com/embed/yhxrfOWVnaA?si=QG2XeyHLZSY4aGSX")
new Hymn("Praise to the Lord, the Almighty", 601, "", "", "https://www.youtube.com/embed/3NNatbKemz0?si=osg9I05Avx9VVZbk");
new Hymn("Praise to you o christ our saviour", 200, "", "", "https://www.youtube.com/embed/mybxBzhONyU?si=TAS1uxRc6ZY-Bq5V");
new Hymn("Saints of God in Glory", "-", "", "", "https://www.youtube.com/embed/Rtb1UHBON0k?si=1Y0wAruG-INx8oJP");
new Hymn("See amid the winter's snow", 151, "", "", "https://www.youtube.com/embed/T4OqarWpBWM?si=g-8h5ggRdBSzrQFY")
new Hymn("Seek ye first", 820, "", "", "https://www.youtube.com/embed/EsBpM9IcBts?si=CYmfUYl5QoX9Jc9s")
new Hymn("Silent Night", 136, "./music/hymns/silent night/sheetmusic/SilentNight.pdf", { "satb": "./music/hymns/silent night/audio/silent night - satb.mp3", "melody": "./music/hymns/silent night/audio/silent night - melody.mp3", "alto": "./music/hymns/silent night/audio/silent night - alto.mp3", "tenor": "./music/hymns/silent night/audio/silent night - tenor.mp3", "bass": "./music/hymns/silent night/audio/silent night - bass.mp3", "piano": "./music/hymns/silent night/audio/silent night - piano.mp3" }, "https://www.youtube-nocookie.com/embed/POcDlbYiF9c?si=cBj0zCzSgsO6fK7T");
new Hymn("Sing of Mary, pure and lowly", 341, "", "", "https://www.youtube.com/embed/Ap6Hym_ERQM?si=dN6iC0-7Wsk2DXnz");
new Hymn("Sing of the Lord's Goodness", 713, "", "", "https://www.youtube.com/embed/xzTXl_jA-XQ?si=4Poy3GZQvRYyieDe")
new Hymn("Sing we of the blessed Mother", 344, "", "", "https://www.youtube.com/embed/zYZ4MbY5kG0?si=2NTmZecGpeCPOkvP");
new Hymn("Shine Jesus shine", 770, "", "", "https://www.youtube.com/embed/nC5CCWZu3c4?si=6gQLvMf6z_GntZlh");
new Hymn("Songs of thankfulness and praise", 172, "", "", "https://www.youtube.com/embed/I4cg0aOczWo?si=qM_sYExeos-qFcRg")
new Hymn("Soul of my saviour", 938, "", "", "https://www.youtube.com/embed/2AdFNZfGpSs?si=7XC-fDreDy8k-mPP")
new Hymn("Spirit of God", "sheet", "", "", "https://www.youtube.com/embed/boC7tn31vLc?si=PKBGjGK3-eUORtO8")
new Hymn("Spirit of the living God", 306, "", "", "https://www.youtube.com/embed/vSFUkLUTJAY?si=YuczmqHL6SGr2DVk")
new Hymn("Stay with me", 249, "", "", "https://www.youtube.com/embed/FCr2tn4yYKY?si=aDsPK3waY6YgSzTZ")
new Hymn("Sweet Heart of Jesus", "CFE 673", "", "", "https://www.youtube.com/embed/hJsAjEgTShI?si=xkc-i4VbwAUDxb0x")
new Hymn("Sweet Sacrament Divine", 663, "", "", "https://www.youtube.com/embed/6N1IfoGFF-I?si=4SrRraG5OQcqP0KN");
new Hymn("Take my life and let it be", 874, "", "", "https://www.youtube.com/embed/VUitRcLnfNk?si=zYJqQe2royTp1q_b")
new Hymn("Take our bread", 605, "", "", "https://www.youtube.com/embed/g0amLuMeVjY?si=UbwdvgeVfH5Nv_KV");
new Hymn("Taste & See", "Sheet", "./music/hymns/Taste and See/sheetmusic/Taste & See (chords & lyrics).pdf", { "satb": "./music/hymns/Taste and See/audio/Taste & See - SATB.mp3", "melody": "./music/hymns/Taste and See/audio/Taste & See - Melody.mp3", "alto": "./music/hymns/Taste and See/audio/Taste & See - Alto.mp3", "tenor": "./music/hymns/Taste and See/audio/Taste & See - Tenor.mp3", "bass": "./music/hymns/Taste and See/audio/Taste & See - Bass.mp3", "piano": "./music/hymns/Taste and See/audio/Taste & See - Piano.mp3" }, "https://www.youtube.com/embed/cRHOCB0Th0M?si=8tmszbX8vsjWCobF", "", { "Refrain 1": "./music/hymns/Taste and See/sheetmusic/Refrain 1 - SATB.jpg", "Refrain 2": "./music/hymns/Taste and See/sheetmusic/Refrain 2 - SATB.jpg", "Refrain 3": "./music/hymns/Taste and See/sheetmusic/Refrain 3 - SATB.jpg", "Refrain 4": "./music/hymns/Taste and See/sheetmusic/Refrain 4 - SATB.jpg" }, { "Timer": 32, "ImgOrder": [1, 2, 1, 3, 1, 4, 1] }) //Timer should be 32)
new Hymn("Teach me, O God", "Sheet", "", "", "https://www.youtube.com/embed/__voVCEZo3w?si=VGI6iwUsEg71Hexm")
new Hymn("Tell out my soul", 880, "", "", "https://www.youtube.com/embed/A59pfx4sb2Q?si=2CAw8d2OBfjEWvFT");
new Hymn("The angel Gabriel", 113, "", "", "https://www.youtube.com/embed/pliqObTHxUQ?si=n-iBUx5I6ggQvds1");
new Hymn("The Church's One Foundation", 830, "", "", "https://www.youtube.com/embed/1ooRvCyULoU?si=c381yxAE3XBSKWhi");
new Hymn("The day of Resurrection", 283, "", "", "https://www.youtube.com/embed/49hPB6NTVEE?si=UjT6P_mLMGsWZQxs")
new Hymn("The day thou gavest", 679, "", "", "https://www.youtube.com/embed/FlCF3-aDpb0?si=kW0cJBR8-Y2CVfwP")
new Hymn("The first Nowell", 150, "", "", "https://www.youtube.com/embed/1mItWsC8RtM?si=_cbhrtdvUladP4Yn");
new Hymn("The king of glory comes", 107, "", "", "https://www.youtube.com/embed/aTl1Q8yudfM?si=x0GFpzoPCkMWtZRA");
new Hymn("The kingdom of God", 821, "", "", "https://www.youtube.com/embed/Sy8EHdPYXhk?si=AbkI0NFd_ojkJ0gn&amp;end=126")
new Hymn("The light of Christ", 747, "", "", "https://www.youtube.com/embed/ylgeOR1LT_s?si=_01aQwXMVrFL7dOY");
new Hymn("The Lord Jesus", "-", "", "", "https://www.youtube.com/embed/uqzixjk4egM?si=DBxPww6_bzapF8X8")
new Hymn("The Lord's my shepherd", 806, "", "", "https://www.youtube.com/embed/TXdEVb32SFg?si=pawmxxV4mR5gI_Ij")
new Hymn("The Servant King", 749, "", "", "https://www.youtube.com/embed/A0FSZ_iSYO8?si=sYgfjzP6KVX0B4RL");
new Hymn("The servant song", 924, "", "", "https://www.youtube.com/embed/kdmgpMfnjdU?si=_1NbOSSoFSXhF6AJ")
new Hymn("The Summons", 877, "", "", "https://www.youtube.com/embed/VFXAmB_Iq7k?si=6VEiE0TBf4zx_8W0");
new Hymn("The voice of God", 108, "", "", "https://www.youtube.com/embed/r9EohwMRurc?si=35hV3H_r-sr145bJ")
new Hymn("Thine be the Glory", 287, "", "", "https://www.youtube.com/embed/6qKfVuvG2SY?si=U88MKx7w-wkrgLe7");
new Hymn("This day was made by the Lord", "-", "", "", "https://www.youtube.com/embed/2Xv5LxO_wvo?si=77ddgQs-EgqGaMYA")
new Hymn("This is my body", 627, "", "", "https://www.youtube.com/embed/O-60hfhJzqI?si=_vXX2hQT8MWV5zwl")
new Hymn("This is my will, my one command", 921, "", "", "https://www.youtube.com/embed/-OXw6Lhs7u8?si=TAaIOPJx2OD3MYcu");
new Hymn("This little light of mine", "sheet", "", "", "https://www.youtube.com/embed/XzHl_1_fQ10?si=7GeTwp8W91cVSpBV&amp")
new Hymn("Though the mountains may fall", 785, "", "", "https://www.youtube.com/embed/ghXT5IOzt8g?si=-ITPGRQAbQ-kBRGm");
new Hymn("To Jesus Heart, all burning", 800, "", "", "https://www.youtube.com/embed/rM0EbMA3cJE?si=730e5YZCVTKesQ5l")
new Hymn("Turn to me", 786, "", "", "https://www.youtube.com/embed/C0_8VPBRDgY?si=b2B_ea92iST7WEoQ")
new Hymn("Ubi Caritas", 246, "", "", "https://www.youtube.com/embed/Vvfr_2euIFo?si=aShcg8H8_txp1nBH")
new Hymn("Unless a grain of wheat", 748, "", "", "https://www.youtube.com/embed/hZz35vPa3kA?si=S1vb2MzDsuTDNhX0",)
new Hymn("Unto us is born a son", 152, "", "", "https://www.youtube.com/embed/4_4xMMpcqbM?si=RhsMJeDjUpuP2bYO");
new Hymn("Upon thy table", 606, "", "", "https://www.youtube.com/embed/mTKeKMu0shs?si=G-bRZOzNwJniaYWw");
new Hymn("Virgin wholly marvellous", "cfe 761 (tune349)", "", "", "https://www.youtube.com/embed/pWoCNeVNHuw?si=6Q3BXHqgR85IESkM")
new Hymn("Walk with me, O my Lord", 966, "", "", "https://www.youtube.com/embed/qug1yqeJQ0Y?si=8HEfSWk9ntmnSdT3")
new Hymn("Water of life", 512, "", "", "https://www.youtube.com/embed/p153CSsGRxs?si=_yModMrXNcTu4vYm");
new Hymn("We come to your feast", "Sheet", "", "", "https://www.youtube.com/embed/He1viPvFXzc?si=LFrNiFMv5B6KBU-I")
new Hymn("We have a gospel to proclaim", 852, "", "", "https://www.youtube.com/embed/OXlojQCipg4?si=fxCJvBdV-nCFq-It");
new Hymn("We Should Glory in the Cross", "-", "", "")
new Hymn("We three kings", 170, "", "", "https://www.youtube.com/embed/Lx35_DRIZ8g?si=bCTGGMdpULJm0UDc");
new Hymn("Were you there", 225, "", "", "https://www.youtube.com/embed/7z1SwwFopJk?si=HdluGOjnErTcgVdP");
new Hymn("What a beautiful name", "n/a", "./music/hymns/What a beautiful name/sheetmusic/What a Beautiful Name.pdf", "", "https://www.youtube.com/embed/nQWFzMvCfLE?si=RVe6ehjYO5i6ZIb5")
new Hymn("What child is this", 145, "", "", "https://www.youtube.com/embed/6jroBAl3WW8?si=kZEj9G4qmknU1RlB");
new Hymn("Whatsoever you do", 926, "", "", "https://www.youtube.com/embed/oDa1mcyK8B4?si=_6sQlfjIpREqHU1N")
new Hymn("When I survey the Wondrous Cross", 756, "", "", "https://www.youtube.com/embed/YSh1uU7xpdo?si=h_b1saj9HxZTLxCk", ["When I survey the wondrous cross on which the Prince of Glory died, my richest gain I count but loss, and poor contempt on all my pride.", "Forbid it, Lord, that I should boast, save in the death of Christ, my God; all the vain things that charm me most, I sacrifice them to his blood.", "See from his head, his hands, his feet, sorrow and love flow mingled down; did e’er such love and sorrow meet, or thorns compose so rich a crown?", "His dying crimson like a robe, spreads o’er his body on the Tree; then I am dead to all the globe, and all the globe is dead to me.", "Were the whole realm of nature mine, that were an offering far too small; love so amazing, so divine, demands my soul, my life, my all."])
new Hymn("Where are you bound, Mary?", 343, "", "", "https://www.youtube.com/embed/rPWOEZzNhxM?si=w_alalLvviuN7AX5");
new Hymn("You have put on Christ", "sheet", "", "", "https://www.youtube.com/embed/43TZ4aEO6zw?si=C90qLNV4_OW0cQwF")

//specify liturgies

new Liturgy(new Date("16 apr 2023"), "2nd Sunday of Easter", "A", "Chris", ["At the name of Jesus", "Crown him with many crowns", "Godhead here in hiding", "Sing of Mary, pure and lowly"])
new Liturgy(new Date("23 apr 2023"), "3rd Sunday of Easter", "A", "Chris", ["Christ be our light", "I will be with you", "Bread of life", "Holy virgin by God's decree"])
new Liturgy(new Date("30 apr 2023"), "4th Sunday of Easter", "A", "Chris", ["At the lamb's high feast", "Gifts of bread & wine", "This is my body", "Hail Queen of Heaven"])
new Liturgy(new Date("07 may 2023"), "5th Sunday of Easter", "A", "Chris", ["Sing of the Lord's goodness", "This is my will, my one command", "The light of Christ", "Daily, daily sing to Mary"])
new Liturgy(new Date("14 may 2023"), "6th Sunday of Easter", "A", "Chris", ["Alleluia, sing to Jesus", "Take our bread", "O God you search me", "As I kneel before you"])
new Liturgy(new Date("21 may 2023"), "7th Sunday of Easter", "A", "Julian", ["Gather us in", "In bread we bring you, Lord", "Let all mortal flesh", "Eternal father, strong to save"])
new Liturgy(new Date("28 may 2023"), "Pentecost", "A", "Julian", ["Here I am, Lord", "Here we bring you", "Sweet Sacrament Divine", "Immaculate Mary"])
new Liturgy(new Date("04 jun 2023"), "Trinity Sunday", "A", "Julian", ["Praise my soul the King of heaven", "Blest are you, Lord", "Freely, freely", "Sing of Mary, pure and lowly"])
new Liturgy(new Date("11 jun 2023"), "10th Sunday of Ordinary Time", "A", "Julian", ["Love divine, all loves excelling", "O bread of heaven", "The servant King", "I'll sing a hymn to Mary"])
new Liturgy(new Date("18 jun 2023"), "11th Sunday of Ordinary Time", "A", "Julian", ["Shine Jesus Shine", "All that I am", "Be thou my vision", "O purest of creatures"])
new Liturgy(new Date("25 jun 2023"), "12th Sunday of Ordinary Time", "A", "Julian", ["Tell out my soul", "Take our bread", "Do not be afraid", "O lady, full of God's own grace"])

new Liturgy(new Date("29 jun 2023"), "Saints Peter & Paul", "A", "Chris", ["Our God reigns", "The Summons", "He is Lord", "For all the saints"])

new Liturgy(new Date("08 dec 2024"), "2nd Sunday Advent", "C", "Chris", ["On jordan's bank", "praise to you o christ our saviour", "this is my body", "holy virgin by god's decree"])
new Liturgy(new Date("15 dec 2024"), "3rd Sunday Advent", "C", "Chris", ["the voice of god", "holy is his name", "the king of glory comes", "blessed virgin mother"]);
new Liturgy(new Date("22 dec 2024"), "4th Sunday Advent", "C", "Chris", ["long ago prophets knew", "the angel gabriel", "in the breaking of the bread", "o mary conceived in the grace of your son"]);
new Liturgy(new Date("24 dec 2024"), "Christmas Eve", "C", "Chris", ["on christmas night all christians sing", "it came upon the midnight clear", "once in royal david's city", "the first Nowell"]);
new Liturgy(new Date("25 dec 2024"), "Christmas Day", "C", "Chris", ["unto us is born a son", "hark the herald angels sing", "silent night", "o come all ye faithful"]);
new Liturgy(new Date("29 dec 2024"), "Feast of Holy Family", "C", "Chris", ["what child is this", "in the bleak mid-winter", "bread of life", "sing of mary, pure and lowly"]);
new Liturgy(new Date("01 jan 2025"), "Mary the Holy mother of God", "C", "Chris", ["I'll sing a hymn to mary", "hail queen of heaven", "as i kneel before you", "holy virgin by god's decree"]);
new Liturgy(new Date("5 jan 2025"), "The Epiphany", "C", "Chris", ["bethlehem of noblest cities", "As with gladness men of old", "We three kings", "As I kneel before you"]);
new Liturgy(new Date("12 jan 2025"), "The Baptism of the Lord", "C", "Chris", ["i heard the voice of Jesus say", "water of life", "o let all who thirst", "hail queen of heaven"]);
new Liturgy(new Date("19 jan 2025"), "2nd Sunday of Ordinary Time", "C", "Chris", ["The Church's one foundation", "Lay your hands", "One Bread, One Body", "Immaculate Mary"]);
new Liturgy(new Date("26 jan 2025"), "3rd Sunday of Ordinary Time", "C", "Chris", ["We have a gospel to proclaim", "Blest are you, Lord", "This is my body", "Where are you bound, Mary?"]);
new Liturgy(new Date("2 Feb 2025"), "The Presentation of the Lord", "C", "Chris", ["Sing of the Lord's Goodness", "The King of Glory Comes", "The light of Christ", "Daily, daily sing to Mary"]);
new Liturgy(new Date("9 Feb 2025"), "5th Sunday of Ordinary Time", "C", "Chris", ["Follow me, follow me", "The Summons", "Dear Lord and Father of mankind", "Sing we of the blessed Mother"]);

new Liturgy(new Date("16 Feb 2025"), "6th Sunday of Ordinary Time", "C", "Julian", ["Our God reigns", "Blest are you, Lord", "O God, our help in ages past", "Immaculate Mary"]);
new Liturgy(new Date("23 Feb 2025"), "7th Sunday of Ordinary Time", "C", "Julian", ["God of mercy and compassion", "Make me a channel of your peace", "Freely, freely", "O lady, full of God's own grace"]);
new Liturgy(new Date("2 Mar 2025"), "8th Sunday of Ordinary Time", "C", "Julian", ["Praise to the Lord, the Almighty", "Alleluia, Sing to Jesus", "Be thou my vision", "O purest of creatures"]);
new Liturgy(new Date("5 Mar 2025"), "Ash Wednesday", "C", "Chris", ["Though the mountains may fall", { "During Ashing": "Hosea (Come back to me)" }, "Upon thy table", "Be still and know I am with you", "As I kneel before you"]);
new Liturgy(new Date("9 Mar 2025"), "1st Sunday of Lent", "C", "Julian", ["He who would valiant be", "Lead us, heavenly father", "Father, I place into your hands", "Hail Queen of heaven"]);
new Liturgy(new Date("16 Mar 2025"), "2nd Sunday of Lent", "C", "Julian", ["Shine Jesus shine", "Christ be our light", "Immortal, invisible", "I'll sing a hymn to Mary"]);
new Liturgy(new Date("23 Mar 2025"), "3rd Sunday of Lent", "C", "Chris", ["Praise to the holiest in the height", "All my hope on God is founded", "Upon thy table", "O God you search me", "Guide me O thou great redeemer"]);
new Liturgy(new Date("30 Mar 2025"), "4rd Sunday of Lent", "C", "Julian", ["God is love his the care", "My song is love unknown", "The Church's one foundation", "Holy virgin by God's decree"]);
new Liturgy(new Date("6 Apr 2025"), "5th Sunday of Lent", "C", "Julian", ["Love divine all loves excelling", "Here we bring you", "Amazing grace", "Sing of Mary, pure and lowly"])
new Liturgy(new Date("13 Apr 2025"), "Palm Sunday", "C", "Chris", ["All glory laud and honour", "The servant king", "Were you there", "Holy virgin by god's decree"])
new Liturgy(new Date("17 Apr 2025"), "Holy Thursday", "C", "Chris", ["We Should Glory in the Cross", { "Washing of feet": "Jesu, Jesu, fill us with your love" }, { "Washing of feet": "The Lord Jesus" }, "Ubi Caritas", "This is my body", "Of the Glorious Body Telling", "Stay with me"])
new Liturgy(new Date("19 Apr 2025"), "Easter Vigil", "C", "Chris", ["Saints of God in Glory", "Water of life", "Christ be our light", "bread of life", "Thine be the Glory"])
new Liturgy(new Date("20 Apr 2025"), "Easter Sunday", "C", "Chris", ["Sing of the Lord's goodness", "Jesus Christ is risen today", "Alleluia, Alleluia, give thanks", "Tell out my soul"])
new Liturgy(new Date("27 Apr 2025"), "2nd Sunday of Easter", "C", "Chris", ["At the name of Jesus", "Now the green blade riseth", "He is Lord", "O Mother Blest"]);
new Liturgy(new Date("4 May 2025"), "3rd Sunday of Easter", "C", "Chris", ["Crown him with many Crowns", "I will be with you", "One bread, One body", "Hail Queen of heaven"]);
new Liturgy(new Date("11 May 2025"), "4th Sunday of Easter", "C", "Chris", ["Our God reigns", "Come to the river", "The Lord's my Shepherd", "All people that on earth do dwell", "immaculate Mary"])
new Liturgy(new Date("18 May 2025"), "5th Sunday of Easter", "C", "Chris", ["God is love, his the care", "This is my will, my one command", "This is my body", "As I kneel before you"])
new Liturgy(new Date("25 May 2025"), "6th Sunday of Easter", "C", "Julian", ["Love divine all loves excelling", "Dear Lord and father of mankind", "A new commandment", "Christ be our light"])
new Liturgy(new Date("29 May 2025"), "Ascension of Our Lord", "C", "Chris", ["A hymn of glory let us sing!", "He is Lord", "This is my body", "Crown him with many crowns"])
new Liturgy(new Date("1 Jun 2025"), "7th Sunday of Easter", "C", "Julian", ["I heard the voice of Jesus say", "Alleluia, Sing to Jesus", "Fight the Good Fight", "Mary Immaculate, Star of the morning"])
new Liturgy(new Date("8 Jun 2025"), "Pentecost Sunday", "C", "Julian", ["Shine Jesus Shine", "Holy Spirit Lord of Light", "Breathe on me, breath of God", "O Lady full of God's own grace"])
new Liturgy(new Date("15 Jun 2025"), "Trinity Sunday", "C", "Julian", ["Eternal Father, Strong to save", "Lead us, heavenly Father", "For the beauty of the Earth", "I'll sing a Hymn to Mary"])
new Liturgy(new Date("22 Jun 2025"), "Corpus Christi", "C", "Julian", ["Gather us in", "At the lamb's high feast", "Godhead here in hiding", "O mother blest"])
new Liturgy(new Date("29 Jun 2025"), "St Peter & St Paul", "C", "Julian", ["Follow me, follow me", "My Song is love unknown", "Be thou my vision", "Sing of Mary pure and lowly"])
new Liturgy(new Date("6 Jul 2025"), "14th Sunday in Ordinary Time", "C", "Julian", ["Praise my soul the King of Heaven", "Gifts of bread & wine", "Soul of my saviour", "Hail Queen of Heaven"])
new Liturgy(new Date("13 Jul 2025"), "15th Sunday in Ordinary Time", "C", "Julian", ["God is Love, His the care", "O Worship the King", "The Church's One Foundation", "O Purest of Creatures"])
new Liturgy(new Date("20 Jul 2025"), "16th Sunday in Ordinary Time", "C", "Julian", ["All are welcome", "Bread of life", "Christ be beside me", "Daily daily sing to Mary"])
new Liturgy(new Date("27 Jul 2025"), "17th Sunday in Ordinary Time", "C", "Julian", ["He who would valiant be", "Sweet Sacrament Divine", "When I survey the Wondrous Cross", "Virgin Wholly Marvellous"])
new Liturgy(new Date("3 Aug 2025"), "18th Sunday in Ordinary Time", "C", "Chris", ['Dear Lord and Father of Mankind', 'Take our bread', 'All my hope on God is founded', "I'll sing a hymn to Mary"])
new Liturgy(new Date("10 Aug 2025"), "19th Sunday in Ordinary Time", "C", "Chris", ["O Lord my God", "Do not be afraid", "This is my body", "Holy Virgin, by God's decree"], ["Bless the Lord, my soul", "10,000 reasons"])
new Liturgy(new Date("15 Aug 2025"), "The Assumption of the Blessed Virgin Mary", "C", "Chris", ["I'll sing a hymn to Mary", "O Mother blest", "Holy is his name", "As I kneel before you"])
new Liturgy(new Date("17 Aug 2025"), "20th Sunday in Ordinary Time", "C", "Chris", ["The Church's one foundation", "I am the bread of life", "Be still for the presence of the Lord", "Sing we of the blessed Mother"], ["My song is love unknown"])
new Liturgy(new Date("24 Aug 2025"), "21st Sunday in Ordinary Time", "C", "Chris", ["Tell out my soul", "Alleluia Sing to Jesus", "One bread, one body", "Hail, Queen of heaven"], ["Laudate Dominum", "Laudate Dominum2"])
new Liturgy(new Date("31 Aug 2025"), "22nd Sunday in Ordinary Time", "C", "Chris", ["Christ is our King", "Whatsoever you do", "The servant song", "Sing of Mary, pure and lowly"], ["O Lord hear my prayer"])
new Liturgy(new Date("7 Sep 2025"), "23rd Sunday in Ordinary Time", "C", "Chris", ["Lord of all hopefulness", "The Summons", "All that I am", "My soul proclaims you, mighty God"], ["As the deer longs"])
new Liturgy(new Date("14 Sep 2025"), "The Exaltation of the Holy Cross", "C", "Chris", ["Christ is made the sure foundation", "When I survey the wondrous cross", "He is Lord", "I'll sing a hymn to Mary"], ["In Christ alone", "Glory be to Jesus"])
new Liturgy(new Date("21 Sep 2025"), "25th Sunday in Ordinary Time", "C", "Chris", ["For the healing of the nations", "In bread we bring you, Lord", "O let all who thirst", "Hail Queen of heaven"], ["O Lord hear my prayer"])
new Liturgy(new Date("28 Sep 2025"), "26th Sunday in Ordinary Time", "C", "Chris", ["Praise to the Lord, the almighty", "The Lord's my shepherd", "Christ be our light", "As I kneel before you"])
new Liturgy(new Date("5 Oct 2025"), "27th Sunday in Ordinary Time", "C", "Chris", ["Though the mountains may fall", "Walk with me, O my Lord", "Lord of Creation, to you be all praise", "Holy virgin by God's decree"])
new Liturgy(new Date("12 Oct 2025"), "28th Sunday in Ordinary Time", "C", "Chris", ["All people that on earth do dwell", "Amazing Grace", "Be still for the presence of the Lord", "Sing we of the blessed mother"], ["Bless the Lord my soul", "10,000 reasons"])
new Liturgy(new Date("19 Oct 2025"), "29th Sunday in Ordinary Time", "C", "Chris", ["All my hope on God is founded", "Father in my life I see", "Father, hear the prayer we offer", "Immaculate Mary"], ["Centre of my life", "O Lord, hear my prayer"])
new Liturgy(new Date("26 Oct 2025"), "30th Sunday in Ordinary Time", "C", "Chris", ["Tell out my soul", "In bread we bring you Lord", "Dear Lord and father of mankind", "Blessed virgin mother"], ["Bless the Lord my soul", "Centre of my life", "O Lord hear my prayer", "Taste and See"])
new Liturgy(new Date("2 Nov 2025"), "Solemnity of All Saints", "C", "Chris", ["For all the Saints", "Be thou my vision", "Holy holy holy, Lord God almighty", "As I kneel before you"], ["Christ be beside me"])
new Liturgy(new Date("3 Nov 2025"), "All Souls Day", "C", "Chris", ["I am the bread of life", "The Lord's my shepherd", "Abide with me", "O Lord my God"]);
new Liturgy(new Date("9 Nov 2025"), "32nd Sunday in Ordinary Time", "C", "Julian", ["The day of Resurrection", "Lord of all Hopefulness", "Fight the good fight", "Daily daily, sing to Mary"], ["Come to the river"]);
new Liturgy(new Date("16 Nov 2025"), "33rd Sunday in Ordinary Time", "C", "Julian", ["Love Divine all Loves Excelling", "Alleluia sing to Jesus", "All Glory, Laud and honour", "O Purest of creatures"], ["Turn to me"])
new Liturgy(new Date("23 Nov 2025"), "Christ The King", "C", "Julian", ["Crown him with many crowns", "At the lamb's high feast", "At the name of Jesus", "Holy virgin by God's decree"])
new Liturgy(new Date("30 Nov 2025"), "1st Sunday of Advent", "A", "Julian", ["Our God Reigns", "Hark! a Herald voice is calling", "O Jesus Christ remember", "Christ be our light"])
new Liturgy(new Date("7 Dec 2025"), "2nd Sunday of Advent", "A", "Julian", ["Praise my soul, the king of heaven", "Hail to the Lord's annointed", "Let all mortal flesh", "Hail Queen of heaven"], ['bread of life'])
new Liturgy(new Date("14 Dec 2025"), "3rd Sunday of Advent", "A", "Julian", ["O come o come Emmanuel", "On jordan's bank", "Christ be beside me", "O lady full of God's own grace"], ['I am the bread of life'])
new Liturgy(new Date("21 Dec 2025"), "4th Sunday of Advent", "A", "Julian", ["Immortal invisible", "Bethlehem of noblest cities", "The angel Gabriel", "Immaculate Mary"], ['O Come, O come Emmanuel'])
new Liturgy(new Date("24 Dec 2025"), "Christmas Eve (St Pauls)", "A", 'Julian', ["O Come all ye faithful", "O Little Town of Bethlehem", "Silent Night", "Joy to the World"])
new Liturgy(new Date("25 Dec 2025"), "Christmas Day", 'A', 'Julian', ["Hark the Herald Angels Sing", "Once in Royal David's City", "Away in a Manger", "Ding dong! Merrily on high"])
new Liturgy(new Date("28 Dec 2025"), "1st Sunday after Christmas", "A", "Julian", ["Come to the Manger", "Jesus, my Lord, my God, my All", "It came upon the Midnight clear", "Sing of Mary, Pure and Lowly"])
new Liturgy(new Date("4 Jan 2026"), "2nd Sunday after Christmas", "A", "Julian", ["Go Tell it on the Mountain", "As with Gladness Men of Old", "See Amid the Winter's Snow", "Virgin Wholly Marvellous"])
new Liturgy(new Date("11 Jan 2026"), "The Baptism of the Lord", "A", "Julian", ["We Three Kings", "The First Nowell", "What Child is This", "O Purest of Creatures"])
new Liturgy(new Date("18 Jan 2026"), "2nd Sunday in Ordinary Time", "A", "Julian", ["Tell out my soul", "Bread of Life", "A New Commandment", "O Lady, full of God's own grace"])
new Liturgy(new Date("25 Jan 2026"), "3rd Sunday in Ordinary Time", "A", "Julian", ["He who would valiant be", "Here we bring you", "Songs of Thankfulness and Praise", "I'll Sing a hymn to Mary"])
new Liturgy(new Date("1 Feb 2026"), "4th Sunday in Ordingary Time", "A", "Chris", ["All my hope on God is founded", "We come to your feast", "All that I am", "Holy is his name"])
new Liturgy(new Date("2 Feb 2026"), "The Presentation of the Lord", "A", "Chris", ["Gather us in", "Blest are you Lord", "The light of Christ", "Shine Jesus Shine"])
new Liturgy(new Date("8 Feb 2026"), "5th Sunday in Ordinary Time", "A", "Chris", ["Seek ye first", "bread of life", "Whatsoever you do", "Hail Queen of heaven"], ["This little light of mine"])
new Liturgy(new Date("15 Feb 2026"), "6th Sunday in Ordinary Time", "A", "Chris", ["Take my life and let it be", "The kingdom of God", "Be thou my vision", "O Mother blest"])
new Liturgy(new Date("18 Feb 2026"), "Ash Wednesday", "A", "Chris", ["Here I am Lord", "In bread we bring you Lord", "Hosea (Come back to me)", "Dear Lord and Father of mankind", "Soul of my saviour"], ["Ubi Caritas"])
new Liturgy(new Date("22 Feb 2026"), "1st Sunday of Lent", "A", "Chris", ["I am the bread of life", "Praise to you, O Christ our Saviour", "Love divine all loves excelling", "Holy Virgin, by God's decree"], ["Bread of life", "God has chosen me"])
new Liturgy(new Date("1 Mar 2026"), "2nd Sunday of Lent", "A", "Chris", ["At the name of Jesus", "When I survey the wondrous Cross", "Christ be our light", "O Mary, conceived in the grace of your Son"], ["Eat this bread", "Taste and see"])
new Liturgy(new Date("8 Mar 2026"), "3rd Sunday of Lent", "A", "Chris", ["Praise my soul the king of Heaven", "Spirit of the living God", "As the deer longs", "Immaculate Mary"], ["Brother sister let me serve you"])
new Liturgy(new Date("15 Mar 2026"), "4th Sunday of Lent", "A", "Chris", ["Be thou my vision", "O the word of my Lord", "The Servant King", "As I kneel before you"], ["Do not be afraid", "Because the Lord is my shepherd"])
new Liturgy(new Date("22 Mar 2026"), "5th Sunday of Lent", "A", "Chris", ["Freely freely", "When I survey the wondrous cross", "This is my body", "Holy virgin by God's decree"], ["Bless the Lord my soul", "Ubi Caritas"])
new Liturgy(new Date("29 Mar 2026"), "Palm Sunday", "A", "Chris", ["All Glory Laud and Honour", "God of mercy and compassion", "O Sacred head", "Holy light on earth's horizon"], ["My song is love unknown"])

new Liturgy(new Date("2 Apr 2026"), "Maundy Thursday", "A", "Chris", ["We should glory in the cross", { "Washing of feet 1": "Brother sister let me serve you" }, { "Washing of feet 2": "The Lord Jesus" }, { "Washing of feet 3": "Ubi Caritas" }, "An upper room", "This is my body", "Of the glorious body telling"])

new Liturgy(new Date("3 Apr 2026"), "Good Friday", "A", "Chris", [{ "The Reproaches": "When I survey the wondrous cross" }, { "Communion": "My song is love unknown" }])
new Liturgy(new Date("4 Apr 2026"), "Easter Vigil", "A", "Chris", [{ "The Litany of the Saints": "Saints of God in glory" }, { "Baptism": "You have put on Christ" }, { "Confirmation": "Spirit of God" }, { "Offertory": "Christ be our light" }, { "Communion": "Bread of life" }, { "Ressesional": "Thine be the glory" }])
new Liturgy(new Date("5 Apr 2026"), "Easter Sunday", "A", "Chris", ["Sing of the lord's goodness", { "The Psalm": "This day was made by the Lord" }, "Jesus Christ is risen today", "Alleluia alleluia give thanks", "He is risen, tell the story"])
new Liturgy(new Date("12 Apr 2026"), "2nd Sunday of Easter", "A", "Julian", ["All creatures of our God & king", "Alleluia sing to Jesus", "Amazing Grace", "O purest of creatures"])
new Liturgy(new Date("19 Apr 2026"), "3rd Sunday of Easter", "A", "Julian", ["Gather us in", "To Jesus, heart all burning", "I will be with you", "O lady, full of God's own grace"])
new Liturgy(new Date("26 Apr 2026"), "4th Sunday of Easter", "A", "Julian", ["All are welcome", "O bread of heaven", "The Lord's my shepherd", "He who would valiant be"])
new Liturgy(new Date("3 May 2026"), "5th Sunday of Easter", "A", "Julian", ["Here I am Lord", "Gifts of bread & wine", "Like a sea without a shore", "Holy virgin by God's decree"])
new Liturgy(new Date("10 May 2026"), "6th Sunday of Easter", "A", "Julian", ["God is love, his the care", "Bread of life", "O come and mourn with me awhile", "Tell out my soul"], "", "Cry out with joy to God, all the earth.")
new Liturgy(new Date("17 May 2026"), "7th Sunday of Easter", "A", "Julian", ["Love divine, all loves excelling", "Crown him with many crowns", "Living Lord", "As I kneel before you"], "", "I believe I shall see the Lord's goodness in the land of the living.", "John 14:18")

new Liturgy(new Date("24 May 2026"), "Pentecost Sunday", "A", "Julian", ["Shine Jesus shine", "Come down O love divine", "Breathe on me, Breath of God", "Hail Queen of heaven"], "", "Send forth your spirit, O Lord, and renew the face of the earth.", "unknown")

new Liturgy(new Date("31 May 2026"), "Trinity Sunday", "A", "Julian", ["Eternal father, strong to save", "Praise to the Lord, the almighty", "Lead us heavenly father", "Immortal invisible"], "", "To be praised and highly exalted for ever!", "Cf. Revelation 1:8")
new Liturgy(new Date("7 Jun 2026"), "Corpus Christi", "A", "Julian", ["Guide me O thou Great redeemer", "Jesus my Lord, my God, my all", "Godhead here in hiding", "Sing of Mary, pure and lowly"], "", "O Jerusalem, glorify the Lord!", "John 6:51")
new Liturgy(new Date("7 Jun 2026"), "1st Holy Communion Mass", "A", "Chris", ["Here I am Lord", "This is my body", "Be still for the presence of the Lord", "Bread of life", "Shine Jesus Shine"]).date.setHours(15);
new Liturgy(new Date("14 Jun 2026"), "11th Sunday in Ordinary Time", "A", "Julian", ["Our God Reigns", "Here we bring you", "Soul of my saviour", "Christ be our light"], ["God has chosen me"], "We are his people, the sheep of his flock.", "Mark 1:15")
new Liturgy(new Date("21 Jun 2026"), "12th Sunday in Ordinary Time", "A", "Julian", ["My God accept my heart this day", "Faith of our fathers", "Lead kindly light", "I'll sing a Hymn to Mary"], ["Do not be afraid", "O the word of my Lord"], "In your great mercy, answer me, O Lord.", "John 15:26b")
new Liturgy(new Date("28 Jun 2026"), "13th Sunday in Ordinary Time", "A", "Julian", ["Hail Redeemer, King Divine", "Dear Lord and father of mankind", "O sacred heart", "Follow me, follow me"], ["Taste and see"], "From all my terrors the Lord set me free.", "Matthew 16:18")
new Liturgy(new Date("5 Jul 2026"), "14th Sunday in Ordinary Time", "A", "Chris", ["Sing of the Lord's Goodness", "The Servant King", "O let all who thirst", "Sing of Mary, Pure and lowly"], ["Taste and see"], "I will bless your name for ever, my God and king.", "Matthew 11:25")
new Liturgy(new Date("12 Jul 2026"), "15th Sunday in Ordinary Time", "A", "Chris", [["Love divine, all loves excelling", "I will be with you"], ["We Come to your feast", "O the word of my Lord"], "Unless a grain of wheat", "Here I am, Lord"], "", "Some seed fell into good soil and yielded its fruit.", "unknown2")
new Liturgy(new Date("19 Jul 2026"), "16th Sunday in Ordinary Time", "A", "Chris", ["Gather us in", "All people that on earth do dwell", "Be still for the presence of the Lord", "O Mother blest"], ["O Lord, hear my prayer", "Amazing Grace"], "O Lord, you are good and forgiving.", "Matthew 11:25")
new Liturgy(new Date("26 July 2026"), "17th Sunday in Ordinary Time", "A", "Chris", ["Seek ye first", "Be thou my vision", "O the Love of my Lord is the essence", "Hail, Queen of heaven"], ["Teach me, O God"], "O Lord, how I love your law!", "Matthew 11:25")
new Liturgy(new Date("2 Aug 2026"), "18th Sunday in Ordinary Time", "A", "Chris", ["Alleluia Sing to Jesus", "Bread of life", "I am the bread of life", "Holy Virgin, by God's decree"], "", "You open your hand and fulfil us, O Lord.", "Matthew 4:4b")
new Liturgy(new Date("9 Aug 2026"), "19th Sunday in Ordinary Time", "A", "Chris", ["Guide me O thou great redeemer", "Be still, and know I am with you", "I will be with you", "As I kneel before you"], ["Eye has not seen", "O the love of my Lord is the essence"], "85(84)")
new Liturgy(new Date("16 Aug 2026"), "The Assumption of the Blessed Virgin Mary", "A", "Chris", ["Holy is his name", "My God loves me", "Mary immaculate, star of the morning", "Immaculate Mary"], ["Magnificat"], "On your right stands the queen in gold of Ophir")
new Liturgy(new Date("23 Aug 2026"), "21st Sunday in Ordinary Time", "A", "Chris", ["All my hope on God is founded", "Praise to the Lord, the Almighty", "Be still for the presence of the Lord", "Holy Virgin, by God's decree"], ["Out of Darkness", "Bread of life", "The summons"], "O Lord, your merciful love is eternal; discard not the work of your hands.")
new Liturgy(new Date("30 Aug 2026"), "22nd Sunday in Ordinary Time", "A", "Chris", ["Dear Lord and father of mankind", "O God you search me", "Christ be our light", "O lady full of God's own grace"], ["Brother sister let me serve you", "Out of darkness", "The summons", "Unless a grain of wheat"])
new Liturgy(new Date("6 Sept 2026"), "23rd Sunday in Ordinary Time", "A", "Chris", ["Gather us in", "Brother, sister let me serve you", "This is my body", "Sing of Mary, pure and lowly"], ["Bread of life"], "O that today you would listen to his voice! ‘Harden not your hearts.’")
new Liturgy(new Date("13 Sept 2026"), "24th Sunday in Ordinary Time", "A", "Chris", ["freely freely", "Make me a channel of your peace", "O let all who thirst", "As I kneel before you"], ["Taste and see", "ubi caritas", "My God loves me"], "The Lord is compassionate and gracious, slow to anger and rich in mercy.")
new Liturgy(new Date("20 Sept 2026"), "25th Sunday in Ordinary Time", "A", "Julian", ["Praise my soul, the king of heaven", "Immortal invisible", "The servant King", "Seek ye first"], "", "The Lord is close to all who call him.")
new Liturgy(new Date("27 Sept 2026"), "26th Sunday in Ordinary Time", "A", "Julian", ["At the name of Jesus", "Lead us heavenly father", "A new commandment", "O purest of creatures"])
new Liturgy(new Date("4 Oct 2026"), "27th Sunday in Ordinary Time", "A", "Julian", ["All creatures of our God & king", "Alleluia sing to Jesus", "My song is love unknown", "Hail queen of heaven"], "", "The vineyard of the Lord is the house of Israel.")
new Liturgy(new Date("11 Oct 2026"), "28th Sunday in Ordinary Time", "A", "Julian", ["Be thou my vision", "All people that on earth do dwell", "The Lord's my shepherd", "Sing of Mary, pure and lowly"], "", "In the Lord's own house shall I dwell for length of days unending.")
new Liturgy(new Date("18 Oct 2026"), "29th Sunday in Ordinary Time", "A", "Julian", ["Praise to the Lord, the almighty", "O worship the King", "Make me a channel of your peace", "Sing of Mary pure and lowly"], "", "Ascribe to the Lord glory and power.")
new Liturgy(new Date("25 Oct 2026"), "30th Sunday in Ordinary Time", "A", "Julian", ["Love divine all loves excelling", "Dear Lord and Father of mankind", "O perfect love", "As I kneel before you"], "", "I love you, Lord, my strength.")
new Liturgy(new Date("1 Nov 2026"), "All saints day", "A", "Julian", ["For all the saints", "Take my life and let it be", "For the healing of the nations", "Daily daily sing to Mary"], "", "Such are the people who seek your face, O Lord.")
new Liturgy(new Date("8 Nov 2026"), "Remembrance Sunday", "A", "Julian", ["The day thou gavest", "O God our help in ages past", "O come and mourn with me awhile", "He who would valiant be"], "", "For you my soul is thirsting, O Lord, my God.")
new Liturgy(new Date("15 Nov 2026"), "33rd Sunday in Ordinary Time", "A", "Julian", ["Hills of the North rejoice", "Sweet heart of Jesus", "All that I am", "Immaculate Mary"], "", "Blessed are all who fear the Lord.")
new Liturgy(new Date("22 Nov 2026"), "Christ the King", "A", "Julian", ["Hail redeemer King divine", "Crown him with many crowns", "Lord for tomorrow and its needs", "Our God reigns"], "", "The Lord is my shepherd; there is nothing I shall want.")
new Liturgy(new Date("29 Nov 2026"), "1st Sunday of Advent", "B", "Julian", ["Guide me O thou great redeemer", "Hail to the Lord's annointed", "freely freely", "Christ be our light"], "", "Bring us back, O God; let your face shine forth, and we shall be saved.")
new Liturgy(new Date("6 Dec 2026"), "2nd Sunday of Advent", "B", "Julian", ["Tell out my soul", "O come, O come emmanuel", "Hark! a herald voice is calling", "O lady, full of God's own grace"], "", "Show us, O Lord, your mercy, and grant us your salvation.")
new Liturgy(new Date("13 Dec 2026"), "3rd Sunday of Advent", "B", "Chris", ["On Jordan's bank", "Bread of life", "The light of Christ", "Our God Reigns"], ["God has chosen me"], "My soul shall exult in my God.")
new Liturgy(new Date("20 Dec 2026"), "4th Sunday of Advent", "B", "Chris", ["Long ago, prophets knew", "Lo, he comes with clouds descending", "The angel Gabriel", "Holy virgin by God's decree"], ["Magnificat"], "I will sing for ever of your mercies, O Lord.")
new Liturgy(new Date("24 Dec 2026"), "Vigil Mass", "B", "Chris", ["Once in Royal David's city", "Angels we have heard in heaven", "Hark the herald angels sing", "O Come all ye faithful"])
new Liturgy(new Date("25 Dec 2026"), "Christmas Day", "B", "Chris", ["Unto us is born a Son", "The first Nowell", ["See amid the winter's snow", "Away in a manger"], "O Come all ye faithful"], "", "All the ends of the earth have seen the salvation of our God.")
new Liturgy(new Date("26 Dec 2026"), "Mass of St Stephen", "B", "Chris", ["Ding dong! merrily on high", "Unto us is born a Son", "Once in royal David's city", "Joy to the world"])
new Liturgy(new Date("27 Dec 2026"), "The Feast of Holy Family", "B", "Chris", ["In the bleak mid-winter", "Now let your servant go in peace", "Bread of life", "Sing of Mary, pure and lowly"], "", "He, the Lord, is our God; he remembers his covenant for ever.")
new Liturgy(new Date("3 Jan 2027"), "2nd Sunday of Christmas", "B", "Chris", ["As with gladness men of old", "Once in royal David's City", "Christ be our light", "Virgin wholly marvellous"])
//2nd/ 6th/ 17th /20th (A) Sunday of ordinary - 26th of July: "Teach Me, O God (Christopher Walker)"

let nextLiturgy = allLiturgies.filter(x => x.date >= todaysDate);
// nextLiturgy = [allLiturgies[allLiturgies.length - 3]]; //show latest liturgy on opening page (for easier adding)



const liturgyPlan = document.querySelector(".liturgyPlan");

allLiturgies.sort(function (a, b) { return a.date - b.date }); //sort Liturgy array incase not sorted manually

// Psalm & Alleluia
psalmOrNot();
function psalmOrNot() {
    // console.log(document.querySelector(".flex-container button.hymnsTitle").classList.contains("selected"));

    if (document.querySelector(".flex-container button.hymnsTitle").classList.contains("selected") == true) {
        if (nextLiturgy[0].psalm !== undefined && nextLiturgy[0].psalm !== "" && document.getElementById("nextPsalm") === null) {
            addPsalm(nextLiturgy[0].psalm, '.container2', '.container-HymnsAcclamations')


            //Auto-select 1st Psalm button
            document.querySelector(".audioSelection").parentElement.firstElementChild.classList.add("selected")
            document.querySelector(".audioSelection").closest("button").classList.add("active");
        }

        if (nextLiturgy[0].alleluia !== undefined && nextLiturgy[0].alleluia !== "" && document.getElementById("alleluia") === null) {
            addAlleluia(nextLiturgy[0].alleluia.line1, nextLiturgy[0].alleluia.line2)
        }
    } else {
        const element = document.getElementById("psalm0");
        const element2 = document.getElementById("alleluia");
        if (element !== null) {
            element.remove();
            element2.remove();
        }
    }
}
function addPsalm(psalm, insertHere, beforeThis) {
    let psalmCount = document.querySelectorAll("details.psalm").length;

    const psalmDetails = document.createElement("details");
    // psalmDetails.setAttribute("open", "true") //open for editing
    psalmDetails.classList = "psalm";
    if (document.querySelector("button.hymnsTitle").classList.contains("selected")) {
        psalmDetails.id = ("nextPsalm");
    } else {
        psalmDetails.id = `psalm${psalmCount}`;

    }

    psalmDetails.innerHTML = `
    <summary>Psalm <span class=psalm id=psalmNumber${psalmCount}>${psalm.number}</span> 
    </summary>
    <p>"${psalm.response}"</p>`
    if (beforeThis !== undefined) {
        document.querySelector(insertHere).insertBefore(psalmDetails, document.querySelector(beforeThis));
    } else {
        document.querySelector(insertHere).append(psalmDetails);
    }

    if (psalm.img !== undefined && psalm.img !== "") {
        const psalmImage = document.createElement("img");
        psalmImage.classList = "psalmIMG";
        psalmImage.id = `psalmIMG${psalmCount}`
        psalmImage.setAttribute("src", psalm.img)

        if (document.querySelector("button.hymnsTitle").classList.contains("selected")) {
            document.querySelector(`#nextPsalm`).append(psalmImage);

        } else {

            document.querySelector(`#psalm${psalmCount}`).append(psalmImage);
        }

        document.getElementById(`psalmIMG${psalmCount}`).addEventListener("click", (e) => {
            // console.log(e.target)
            e.target.classList.toggle("fullScreen")
        })
    }

    // console.log(document.querySelector(`psalmIMG${psalmCount}`));

    if (psalm.pdf !== undefined && psalm.pdf !== "") {
        const psalmButton = document.createElement("button");
        psalmButton.innerHTML = `<a href="${psalm.pdf}">Full Sheetmusic</a>`
        // psalmButton.textContent = "Full Sheetmusic";
        // psalmButton.setAttribute("onclick", "window.location.href=" + psalmPDF);
        if (document.querySelector("button.hymnsTitle").classList.contains("selected")) {

            document.querySelector(`#nextPsalm`).append(psalmButton);
        } else { document.querySelector(`#psalm${psalmCount}`).append(psalmButton); }
    }

    // if (typeof allPsalms[2].audio == "object"){console.log("success")}else{console.log("failure")}
    if (psalm.audio !== undefined && psalm.audio !== "" && typeof psalm.audio == "object") {



        // for (const property in psalmAudio) {
        //     const tag = document.createElement("h6");
        //     tag.textContent = property;
        //     document.querySelector("#psalm").append(tag);

        //     const audio = document.createElement("audio");
        //     audio.id = 'psalmAudio';
        //     audio.setAttribute("controls", true);
        //     audio.setAttribute("loop", true);
        //     audio.setAttribute("preload", 'metadata');
        //     audio.setAttribute("src", psalmAudio[property]);
        //     audio.classList = "mediaPlayer__audio";

        //     document.querySelector("#psalm").append(audio);


        //     // console.log(`${property}: ${psalmAudio[property]}`);
        //     // for (let index = 0; index < Object.keys(psalmAudio).length; index++) {
        //     // const element = psalmAudio.valueOf()[index];
        //     // console.log(element);
        //     // }

        // }
        // const audio = document.createElement("audio");
        // audio.id = "psalmIMG"
        // audio.setAttribute("src", psalmAudio)
        // document.querySelector("#psalm").append(audio);
    }
    if (psalm.audio !== undefined && psalm.audio !== "") {
        // console.log("Object.keys = " + Object.keys(psalmAudio)[0]);
        // console.log("Object.values = " + Object.values(psalmAudio)[0]);
        // console.log("Object.entries = " + Object.entries(psalmAudio)[0]);


        const mediaPlayer = document.createElement("div");
        mediaPlayer.classList = "product__mediaPlayer";
        mediaPlayer.id = `mediaPlayer${psalmCount}`;
        if (typeof psalm.audio == "string") {
            mediaPlayer.innerHTML = `             
                        <h3 class="mediaPlayer__title">Audio Player</h3>
                        <div class="flexContainer">
                            <div id="mediaPlayer__light${psalmCount}" class= "melody selected"></div>
                            <h4 class=mediaPlayer__description id="mediaPlayer__description${psalmCount}">Psalm ${psalm.number} - Melody</h4>
                        </div>
                        <div class="mediaPlayer__audioDiv">
                            <audio controls preload="metadata" src="${psalm.audio}" class="mediaPlayer__audio"></audio>
                        </div>`
        } else {
            mediaPlayer.innerHTML = `             
                        <div class="container">
                            <svg class="accordion_icon" aria-hidden="true">
                                <use xlink:href="#headphones"></use>
                            </svg>
                            <h3 class="mediaPlayer__title">Audio Player</h3>
                        </div>
                        <div class="flexContainer">
                            <div id="mediaPlayer__light${psalmCount}" class= "${Object.keys(psalm.audio)[0].toLowerCase()} selected"></div>
                            <h4 class=mediaPlayer__description id="mediaPlayer__description${psalmCount}">Psalm ${psalm.number} - ${Object.keys(psalm.audio)[0]}</h4>
                        </div>
                        <div class="mediaPlayer__audioDiv">
                            <audio loop=true class=psalmAudio id=psalmAudio${psalmCount} controls preload="metadata" src="${Object.values(psalm.audio)[0]}" class="mediaPlayer__audio"></audio>
                        </div>
                        <ul id = "audioPartContainer${psalmCount}" class = "product__audioCategory">
                        
                        </ul>
                        `

        }
        if (document.querySelector("button.hymnsTitle").classList.contains("selected")) {
            document.querySelector(`#nextPsalm`).append(mediaPlayer)

        } else { document.querySelector(`#psalm${psalmCount}`).append(mediaPlayer) }
        if (typeof psalm.audio == "object") {
            for (const property in psalm.audio) {
                const part = document.createElement("li");
                part.classList = "visible"

                part.innerHTML = `<div class="audioCategory__light psalm ${property.toLowerCase()}"></div>
            <button class = "audioSelection">${property}</button>`
                document.querySelector(`#audioPartContainer${psalmCount}`).append(part)
            }
            document.getElementById(`audioPartContainer${psalmCount}`).addEventListener("click", (e) => {
                const objKey = e.target.closest('button').textContent;


                // console.log(document.getElementById(`psalmAudio${psalmCount}`));

                e.target.closest('.product__mediaPlayer').querySelector('audio').setAttribute("src", psalm.audio[objKey]);
                e.target.closest('.product__mediaPlayer').querySelector('.mediaPlayer__description').innerText = `Psalm ${psalm.number} - ${objKey}`;

                const partArray = document.querySelectorAll(".audioCategory__light.psalm");
                for (let index = 0; index < partArray.length; index++) {
                    const element = partArray[index];
                    element.classList.remove("selected")
                    // console.log();
                    element.parentElement.lastElementChild.classList.remove("active")
                }
                // console.log(document.querySelectorAll(`.audioCategory__light.psalm.${e.target.innerHTML.toLowerCase()}`))
                // console.log(e.target.parentElement.firstElementChild)
                e.target.parentElement.firstElementChild.classList.add("selected")
                e.target.closest("button").classList.add("active");
            })
        }
    }


    // psalmCount++;
};
function addAlleluia(line1, line2) {
    const alleluia = document.createElement("details")
    alleluia.classList = "alleluia";
    alleluia.id = "alleluia";
    alleluia.innerHTML = `<summary><span>Alleluia</span></summary><p>${line1}<br/>${line2} <br/> <span>Alleluia</span></p>`
    // document.querySelector("#psalm").append(alleluia);
    document.querySelector(".container2").insertBefore(alleluia, document.querySelector(".container-HymnsAcclamations"));

}
function activateButton(cancelButtons, activateButton, addClass) {

    for (let index = 0; index < cancelButtons.length; index++) {
        const element = cancelButtons[index];
        element.classList.remove(addClass)
    }
    activateButton.classList.add(addClass);
}
//add extras section

// addExtras(extra.title, extra.img, extra.sheetMusic, extra.vocalPart, extra.imgTimer);

// , ExtrasIMG, ExtrasPDF, ExtrasAudio, Timer) 
function addExtras(hymnTitle, whereToAppend) {
    // console.log(hymnTitle);

    // const hymn = allHymns.find((element) => element.title)
    hymnTitle.forEach((title, idx) => {
        idx++;
        const hymn = allHymns.find((element) => element.title === title)





        // allHymns.find((element) => element.title === title)

        // console.log(allHymns.find((element) => element.title === "Abide with me"));


        const extra = document.createElement("details");
        // extra.setAttribute("open", "true")
        extra.id = `offExtra${idx}`;
        extra.classList.add("extra");
        extra.innerHTML = `
        <summary> <span id=extraTitle${idx}>${hymn.title}</span> 
        </summary>
        `
        whereToAppend.append(extra);
        if (hymn.img !== undefined && hymn.img !== "") {
            const extrasImage = document.createElement("img");
            extrasImage.id = `extrasIMG${idx}`;
            extrasImage.classList.add("extrasIMG");
            const container = document.createElement("div");
            container.classList.add("imgButtonContainer")




            document.getElementById(`offExtra${idx}`).append(extrasImage);
            document.getElementById(`offExtra${idx}`).append(container);

            // document.querySelector(".imgButtonContainer").parentElement.firstElementChild.classList.add("selected")
            // document.getElementById("extra .imgButtonContainer").closest("button")
            // console.log(document.querySelector("#extra .imgButtonContainer button.audioSelection"));



            if (typeof hymn.img == "object") {



                extrasImage.setAttribute("src", Object.values(hymn.img)[0])
                for (let index = 0; index < Object.keys(hymn.img).length; index++) {
                    const tag = Object.keys(hymn.img)[index];
                    const imgButton = document.createElement("button");
                    imgButton.classList.add("audioSelection");
                    imgButton.textContent = tag;
                    document.querySelector(".imgButtonContainer").append(imgButton);
                }
                document.querySelector(`#offExtra${idx} .imgButtonContainer button.audioSelection`).classList.add("active");
                document.querySelector(".imgButtonContainer").addEventListener("click", (e) => {
                    // console.log(ExtrasIMG[e.target.textContent]);
                    extrasImage.setAttribute("src", hymn.img[e.target.textContent])

                    const imageButtons = document.querySelectorAll(`#offExtra${idx} .imgButtonContainer button`);
                    activateButton(imageButtons, e.target, "active");
                })

                //first img button active
            }
            else {
                console.log(hymn.img);

                extrasImage.setAttribute("src", hymn.img)
            }
            if (hymn.sheetMusic !== undefined && hymn.sheetMusic !== "") {
                const psalmButton = document.createElement("button");
                psalmButton.innerHTML = `<a href="${hymn.sheetMusic}">Full Sheetmusic</a>`
                // psalmButton.textContent = "Full Sheetmusic";
                // psalmButton.setAttribute("onclick", "window.location.href=" + psalmPDF);
                document.getElementById(`offExtra${idx}`).append(psalmButton);
            }
            // document.getElementById(`ExtrasIMG${idx}`).addEventListener("click", (e) => {
            //     e.target.classList.toggle("fullScreen");
            // })
        }
        // console.log(hymn.img);


        // if (typeof allPsalms[2].audio == "object"){console.log("success")}else{console.log("failure")}
        // if (ExtrasAudio !== undefined && ExtrasAudio !== "" && typeof ExtrasAudio == "object") {




        // }
        // console.log(typeof ExtrasAudio)
        // if (ExtrasAudio !== undefined && ExtrasAudio == "object") {
        // console.log("Object.keys = " + Object.keys(psalmAudio)[0]);
        // console.log("Object.values = " + Object.values(psalmAudio)[0]);
        // console.log("Object.entries = " + Object.entries(psalmAudio)[0]);

        if (hymn.vocalPart !== undefined && hymn.vocalPart !== "") {
            const mediaPlayer = document.createElement("div");
            mediaPlayer.classList = "product__mediaPlayer";
            mediaPlayer.id = `mediaPlayer${idx}`;
            // console.log(hymn.vocalPart);

            if (typeof hymn.vocalPart == "string") {
                mediaPlayer.innerHTML = `             
                <h3 class="mediaPlayer__title">Audio Player</h3>
                <div class="flexContainer">
                <div id="$mediaPlayer__light${idx}" class= "melody selected"></div>
                <h4 id="mediaPlayer__description${idx}"> ${hymnTitle} - Melody</h4>
                </div>
                <div class="mediaPlayer__audioDiv">
                <audio controls preload="metadata" src="${hymn.vocalPart}" class="mediaPlayer__audio"></audio>
                </div>`
            } else {
                mediaPlayer.innerHTML = `             
                <div class="container">
                <svg class="accordion_icon" aria-hidden="true">
                <use xlink:href="#headphones"></use>
                </svg>
                <h3 class="mediaPlayer__title">Audio Player</h3>
                </div>
                <div class="flexContainer">
                <div id="mediaPlayer__light${idx}" class= "${Object.keys(hymn.vocalPart)[0].toLowerCase()} selected"></div>
                <h4 id="mediaPlayer__description${idx}"> ${hymn.title} - ${Object.keys(hymn.vocalPart)[0]}</h4>
                </div>
                <div class="mediaPlayer__audioDiv">
                <audio loop=true id="psalmAudio${idx}" controls preload="metadata" src="${Object.values(hymn.vocalPart)[0]}" class="mediaPlayer__audio"></audio>
                
                </div>
                <ul id = "audioPartContainer${idx}" class = "product__audioCategory">
                
                </ul>
                `

            }


            document.getElementById(`offExtra${idx}`).append(mediaPlayer)
            // console.log(document.getElementById("psalmAudio"));
            // console.log(document.getElementById(`extra${idx}`));

            for (const property in hymn.vocalPart) {
                const part = document.createElement("li");
                part.classList = "visible"

                part.innerHTML = `<div class="audioCategory__light extra ${property.toLowerCase()}"></div>
            <button class = "audioSelection">${property}</button>`
                document.querySelector(`#audioPartContainer${idx}`).append(part)
            }


            const mediaPlayerButtons = document.querySelectorAll(`#offExtra${idx} #mediaPlayer${idx} #audioPartContainer${idx} button`)
            const mediaPlayerLights = document.querySelectorAll(`#offExtra${idx} #mediaPlayer${idx} #audioPartContainer${idx} .audioCategory__light`)
            // console.log(mediaPlayerButtons);

            activateButton(mediaPlayerButtons, mediaPlayerButtons[0], "active");
            activateButton(mediaPlayerLights, mediaPlayerLights[0], "selected");

            document.getElementById(`audioPartContainer${idx}`).addEventListener("click", (e) => {
                const objKey = e.target.closest('button').textContent;
                // console.log(psalmAudio[objKey]);
                // console.log(hymn.vocalPart[objKey]);

                document.getElementById(`psalmAudio${idx}`).setAttribute("src", hymn.vocalPart[objKey]);
                console.log(`mediaPlayer__description${idx}`);

                document.getElementById(`mediaPlayer__description${idx}`).innerText = `${hymn.title} - ${objKey}`;

                const partArray = document.querySelectorAll(".audioCategory__light.extra");
                for (let index = 0; index < partArray.length; index++) {
                    const element = partArray[index];
                    element.classList.remove("selected")
                    // console.log();
                    element.parentElement.lastElementChild.classList.remove("active")
                }
                // console.log(document.querySelectorAll(`.audioCategory__light.psalm.${e.target.innerHTML.toLowerCase()}`))
                // console.log(e.target.parentElement.firstElementChild)
                e.target.parentElement.firstElementChild.classList.add("selected")
                e.target.closest("button").classList.add("active");
            })
        }
        //Add video to Offertory Extras articles

        addVideoArticle(hymn.video);
        function addVideoArticle(vidLink) {
            const vidArticle = document.createElement('div');


            vidArticle.classList = "product__mediaPlayer";
            vidArticle.id = `extrasVideo${idx}`;




            vidArticle.innerHTML = `             
                <div class="container">
                <svg class="accordion_icon" aria-hidden="true">
                <use xlink:href="#youTube"></use>
                </svg>
                <h3 class="mediaPlayer__title">Video Player</h3>
                </div>
                
                <iframe frameborder="1" src="${vidLink}" allow="fullscreen" loading="lazy" width="auto" height="auto" referrerpolicy="no-referrer-when-downgrade" allow="compute-pressure"></iframe>
                `



            document.getElementById(`offExtra${idx}`).append(vidArticle)

            /*
            vidArticle.id = `extrasVideo${idx}`;
            vidArticle.classList = ('accordion_panel panel accordion_open open plusGap');

            vidArticle.innerHTML = `<h2 class="panel_heading visible" id="panel4_heading${idx}">
                       <button class="accordion_trigger" aria-controls="panel4_content" aria-expanded="false">
                          <span class="accordion_title" id="panel4_title${idx}">Video</span>
                          <svg class="accordion_icon" aria-hidden="true">
                             <use xlink:href="${vidLink}"></use>
                       </svg>
                         </button>
                        <button class="closePanel"><span class="x">x</span></button>
                   </h2>

                    <div class="accordion_content" id="panel4_content${idx}" aria-labelledby="panel4_heading" aria-hidden="true"
                       role="region">
                        <iframe frameborder="1" src="${vidLink}" allow="fullscreen" loading="lazy" width="auto" height="auto"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerpolicy="no-referrer-when-downgrade"></iframe>
                       <img src="./images/danSchutteMass.png" alt="" class="accordion_image">
                    </div>`
*/
            // document.getElementById(`offExtra${idx}`).appendChild(vidArticle);
            /* 
            <div id="panel4" class="accordion_panel panel accordion_open open plusGap">
                <h2 class="panel_heading visible" id="panel4_heading">
                    <button class="accordion_trigger" aria-controls="panel4_content" aria-expanded="false">
                        <span class="accordion_title" id="panel4_title">Video</span>
                        <svg class="accordion_icon" aria-hidden="true">
                            <use xlink:href="#youTube"></use>
                        </svg>
                    </button>
                    <button class="closePanel"><span class="x">x</span></button>
                </h2>

                <div class="accordion_content" id="panel4_content" aria-labelledby="panel4_heading" aria-hidden="true" role="region">
                    <iframe frameborder="1" src="https://www.youtube.com/embed/OeLA1LhqFA4?si=Y_jd5YhNoRzLi9ae" allow="fullscreen" loading="lazy" width="auto" height="auto" referrerpolicy="no-referrer-when-downgrade"></iframe>
                    <img src="./images/danSchutteMass.png" alt="" class="accordion_image">
                </div>
            </div>
            */

        }


        function imgChanger() {
            let imgCount;
            // if (startTime > Timer) { imgCount = Math.floor(startTime / Timer) }
            const audioElement = document.getElementById("psalmAudio");
            //         if (audioElement.paused) {
            //     console.log('Audio is currently paused.');
            // }
            audioElement.addEventListener("playing", (e) => {
                // let startTime = audioElement.currentTime;


                const currentaudioTime = audioElement.currentTime * 1000;
                const sectionTime = hymn.imgTimer['Timer'] * 1000;


                // console.log(e);

                // if (e.type !== "playing"){"paused"};
                // console.log(e.type);
                // console.log();


                imgCount = Math.floor(currentaudioTime / sectionTime);
                imgTimer();
                const my1stInterval = setTimeout(interval, (sectionTime) - (currentaudioTime % sectionTime));


                function interval() {
                    imgTimer();
                    const my2ndInterval = setInterval(imgTimer(), sectionTime);
                    if (audioElement.paused) {
                        clearInterval(my2ndInterval);
                        clearInterval(my1stInterval);
                        // console.log("paused")
                        return;
                    }
                }
                // } 

                // const myInterval = setInterval(imgTimer, 3000);
                function imgTimer(interval) {
                    // console.log(audioElement)
                    if (audioElement.paused) {
                        // clearInterval(my2ndInterval);
                        // clearInterval(my2ndInterval);
                        // console.log("paused")
                        return;
                    }
                    console.log(hymn);

                    if (hymn.imgTimer['ImgOrder'] == undefined) { //If no ImgOrder is defined, then cycle through images 
                        if (Object.keys(`ExtrasIMG${idx}`).length - 1 >= (imgCount + 1)) { imgCount++; } else { imgCount = 0 }
                        document.getElementById(`extrasIMG${idx}`).setAttribute("src", Object.values(hymn.img)[imgCount]);
                    } else {//follow ImgOrder from hymn Timer
                        if (imgCount == (hymn.imgTimer['ImgOrder'].length) - 1) { imgCount = 0; }
                        console.log(hymn.imgTimer['ImgOrder'][imgCount])
                        document.getElementById(`extrasIMG${idx}`).setAttribute("src", Object.values(hymn.img)[(hymn.imgTimer['ImgOrder'][imgCount]) - 1]);
                        imgCount++;

                    }
                }
            })
        }
    });




};

document.querySelector(".liturgyPlan .flex-container").addEventListener("click", (e) => {
    if (!e.target.closest('button')) { return }
    const clickedText = e.target.closest('button').textContent;
    function makeCategorySelection() { }

    const selectionButtons = document.querySelectorAll(".liturgyPlan .flex-container button");
    const selectionContent = wrapper.querySelectorAll(".container-HymnsAcclamations .liturgyContents");
    // const selectionContent2 = wrapper.querySelectorAll(".container-HymnsAcclamations");


    for (let index = 0; index < selectionButtons.length; index++) {
        const element = selectionButtons[index];
        element.classList.remove("selected");
    }
    for (let index = 0; index < selectionContent.length; index++) {
        const element = selectionContent[index];
        element.classList.remove("selected");
        element.classList.add("hidden")
    }


    switch (clickedText) {
        case "Acclamations":
            // generateLiturgyButtons("remove")

            if (document.querySelector("details.extra") !== null) {
                document.querySelector("details.extra").remove();
            }
            if (document.getElementById("nextPsalm") !== null) {
                document.getElementById("nextPsalm").remove();
            }
            if (document.getElementById("alleluia") !== null) {
                document.getElementById("alleluia").remove();
            }
            if (document.querySelector("div.liturgyMonths") !== null) {
                document.querySelector("div.liturgyMonths").remove();
            }

            if (document.getElementById("listOfLiturgies") !== null) {
                document.getElementById("listOfLiturgies").remove();
            }
            if (document.getElementById("dateTitle") !== null) {
                document.getElementById("dateTitle").remove();
            }
            if (document.getElementById("extras-container") !== null) {
                document.getElementById("extras-container").remove();
            }

            liturgyPlan.querySelector(".acclamationsTitle").classList.add("selected");
            // liturgyPlan.querySelector(".hymnsTitle", ".hymns").classList.remove("selected");
            liturgyPlan.querySelector(".acclamations").classList.add("selected");

            // liturgyPlan.querySelector(".hymns").classList.remove("selected");

            liturgyPlan.querySelector(".container").classList.add("hidden");
            if (document.querySelector("details.extra") !== null) {
                document.querySelector("details.extra").remove();
            }
            break;
        case "Next":
            // generateLiturgyButtons("remove")
            generateLiturgyButtons("remove")
            // liturgyPlan.querySelector(".acclamationsTitle").classList.remove("selected");
            liturgyPlan.querySelector(".hymnsTitle", ".hymns").classList.add("selected");
            // liturgyPlan.querySelector(".acclamations").classList.remove("selected");
            liturgyPlan.querySelector(".hymns").classList.add("selected");

            liturgyPlan.querySelector(".container").classList.remove("hidden");
            if (document.querySelector("details.extra") !== null) {
                document.querySelector("details.extra").remove();
            }
            if (document.querySelector("div.liturgyMonths") !== null) {
                document.querySelector("div.liturgyMonths").remove();
            }
            if (document.getElementById("listOfLiturgies") !== null) {
                document.getElementById("listOfLiturgies").remove();
            }
            if (document.getElementById("dateTitle") !== null) {
                document.getElementById("dateTitle").remove();
            }
            if (document.getElementById("extras-container") !== null) {
                document.getElementById("extras-container").remove();
            }
            break;
        case "Upcoming":
            generateLiturgyButtons("remove")
            liturgyPlan.querySelector(".container").classList.add("hidden"); //upcoming
            liturgyPlan.querySelector(".easterTitle").classList.add("selected");
            liturgyPlan.querySelector(".futureServices").classList.add("selected");
            liturgyPlan.querySelector(".container").classList.add("hidden");
            if (document.querySelector("details.extra") !== null) {
                document.querySelector("details.extra").remove();
            }
            if (document.getElementById("nextPsalm") !== null) {
                document.getElementById("nextPsalm").remove();
            }
            if (document.getElementById("alleluia") !== null) {
                document.getElementById("alleluia").remove();
            }
            if (document.querySelector("div.liturgyMonths") !== null) {
                document.querySelector("div.liturgyMonths").remove();
            }
            if (document.getElementById("listOfLiturgies") !== null) {
                document.getElementById("listOfLiturgies").remove();
            }
            if (document.getElementById("dateTitle") !== null) {
                document.getElementById("dateTitle").remove();
            }
            // document.getElementById("nextPsalm").remove();
            // document.getElementById("alleluia").remove();
            if (document.getElementById("extras-container") !== null) {
                document.getElementById("extras-container").remove();
            }

            const futureTitles = wrapper.querySelectorAll(".futureServices h4")

            if ((allLiturgies.filter(x => x.date > todaysDate)[1]) != undefined) { futureTitles[0].textContent = allLiturgies.filter(x => x.date > todaysDate)[1].occasion; }
            if ((allLiturgies.filter(x => x.date > todaysDate)[2]) != undefined) { futureTitles[1].textContent = allLiturgies.filter(x => x.date > todaysDate)[2].occasion; }
            if ((allLiturgies.filter(x => x.date > todaysDate)[3]) != undefined) { futureTitles[2].textContent = allLiturgies.filter(x => x.date > todaysDate)[3].occasion; }
            if ((allLiturgies.filter(x => x.date > todaysDate)[4]) != undefined) { futureTitles[3].textContent = allLiturgies.filter(x => x.date > todaysDate)[4].occasion; }
            if ((allLiturgies.filter(x => x.date > todaysDate)[5]) != undefined) { futureTitles[4].textContent = allLiturgies.filter(x => x.date > todaysDate)[5].occasion; }
            if ((allLiturgies.filter(x => x.date > todaysDate)[6]) != undefined) { futureTitles[5].textContent = allLiturgies.filter(x => x.date > todaysDate)[6].occasion; }
            if ((allLiturgies.filter(x => x.date > todaysDate)[7]) != undefined) { futureTitles[6].textContent = allLiturgies.filter(x => x.date > todaysDate)[7].occasion; }
            if ((allLiturgies.filter(x => x.date > todaysDate)[8]) != undefined) { futureTitles[7].textContent = allLiturgies.filter(x => x.date > todaysDate)[8].occasion; }
            if ((allLiturgies.filter(x => x.date > todaysDate)[9]) != undefined) { futureTitles[8].textContent = allLiturgies.filter(x => x.date > todaysDate)[9].occasion; }
            if ((allLiturgies.filter(x => x.date > todaysDate)[10]) != undefined) { futureTitles[9].textContent = allLiturgies.filter(x => x.date > todaysDate)[10].occasion; }
            futureHymnsSection();
            break;

        case "Offertory Extras":
            // generateLiturgyButtons("remove")
            if (document.querySelector("details.extra") !== null) {
                document.querySelector("details.extra").remove();
            }
            if (document.getElementById("nextPsalm") !== null) {
                document.getElementById("nextPsalm").remove();
            }
            if (document.getElementById("alleluia") !== null) {
                document.getElementById("alleluia").remove();
            }
            if (document.querySelector("div.liturgyMonths") !== null) {
                document.querySelector("div.liturgyMonths").remove();
            }
            if (document.getElementById("listOfLiturgies") !== null) {
                document.getElementById("listOfLiturgies").remove();
            }
            if (document.getElementById("dateTitle") !== null) {
                document.getElementById("dateTitle").remove();
            }
            liturgyPlan.querySelector(".container").classList.add("hidden"); //upcoming
            liturgyPlan.querySelector(".container").classList.add("hidden");
            liturgyPlan.querySelector(".extras").classList.add("selected");
            // document.getElementById("psalm").remove()
            // document.getElementById("alleluia").remove()
            if (document.getElementById("offExtra") === null) {
                const extrasContainer = createElement('div', 'extras-container', 'container');

                document.querySelector(".container2").append(extrasContainer)
                addExtras(offertoryExtras, document.querySelector("#extras-container"));
                // , extra.img, extra.sheetMusic, extra.vocalPart, extra.imgTimer);
            }// addExtras(extra2.title, extra.img, extra2.sheetMusic, extra.vocalPart, extra.imgTimer);

            break;
        // console.log(extra);
        // (hymnTitle, ExtrasIMG, ExtrasPDF, ExtrasAudio, Timer)

        case "Full Liturgy Plan":
            if (fullLiturgyPlans !== null) {
                fullLiturgyPlans.length = 0;
            }
            document.getElementById("fullLiturgyBtn").classList.add("selected");
            liturgyPlan.querySelector(".container").classList.add("hidden");


            if (document.querySelector("details.extra") !== null) {
                document.querySelector("details.extra").remove();
            }
            if (document.getElementById("nextPsalm") !== null) {
                document.getElementById("nextPsalm").remove();
            }
            if (document.getElementById("alleluia") !== null) {
                document.getElementById("alleluia").remove();
            }
            if (document.getElementById("extras-container") !== null) {
                document.getElementById("extras-container").remove();
            }

            // liturgyPlan.querySelector("hr").remove();
            // liturgyPlan.querySelector("h3.allHymns").remove();

            if (document.querySelector("div.liturgyMonths") == null) { generateLiturgyButtons(); }
        // liturgyPlan.getElementById("fullLiturgyBtn").classList.add("selected");
    }
    psalmOrNot();
});
let fullLiturgyPlans = [];
function generateLiturgyButtons(remove) {
    let thisYear = new Date().getFullYear();

    const liturgyButtonContainer = document.createElement("div");
    liturgyButtonContainer.classList.add("container", "liturgyMonths", "no-print");
    liturgyButtonContainer.id = "liturgyMonthsContainer"
    liturgyButtonContainer.innerHTML = `
            <div id="yearDiv" >${thisYear}</div>
            <div id="arrowDiv">
            <svg class="arrowMonths" id="leftBtn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41.4 342.6C28.9 330.1 28.9 309.8 41.4 297.3L169.4 169.3C178.6 160.1 192.3 157.4 204.3 162.4C216.3 167.4 224 179.1 224 192L224 256L560 256C586.5 256 608 277.5 608 304L608 336C608 362.5 586.5 384 560 384L224 384L224 448C224 460.9 216.2 472.6 204.2 477.6C192.2 482.6 178.5 479.8 169.3 470.7L41.3 342.7z"/></svg>
            <svg class="arrowMonths" id="rightBtn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M598.6 297.4C611.1 309.9 611.1 330.2 598.6 342.7L470.6 470.7C461.4 479.9 447.7 482.6 435.7 477.6C423.7 472.6 416 460.9 416 448L416 384L80 384C53.5 384 32 362.5 32 336L32 304C32 277.5 53.5 256 80 256L416 256L416 192C416 179.1 423.8 167.4 435.8 162.4C447.8 157.4 461.5 160.2 470.7 169.3L598.7 297.3z"/></svg>
            </div>
            <button class="month" id="january">January</button>
            <button class="month" id="february">February</button>
            <button class="month" id="march">March</button>
            <button class="month" id="april">April</button>
            <button class="month" id="may">May</button>
            <button class="month" id="june">June</button>
            <button class="month" id="july">July</button>
            <button class="month" id="august">August</button>
            <button class="month" id="september">September</button>
            <button class="month" id="october">October</button>
            <button class="month" id="november">November</button>
            <button class="month" id="december">December</button>
    `
    if (remove == "remove" && document.getElementById("liturgyMonthsContainer") !== null) { document.getElementById("liturgyMonthsContainer").remove() }
    else if (remove !== "remove") {
        liturgyPlan.querySelector(".container2").append(liturgyButtonContainer);
        let yearDiv = document.getElementById("yearDiv");
        const lastLiturgy = allLiturgies[allLiturgies.length - 1];
        const firstLiturgy = allLiturgies[0];
        // console.log(monthNames);
        // console.log(monthNames.findIndex((x) => x === 'December'));
        // console.log(monthDateCheck());

        function monthDateCheck() {
            const monthBtns = document.querySelectorAll(".liturgyMonths .month ");
            monthBtns.forEach(btn => {
                //filter for all liturgies of the selected year, then check if they contain each month.
                const answer = allLiturgies.filter((x) => x.date.getFullYear() === Number(yearDiv.innerText)).some(x => x.date.getMonth() == monthNames.findIndex((x) => x === btn.innerText))
                // console.log(answer);
                if (answer !== true) {
                    btn.classList.add("hidden")
                } else {
                    btn.classList.remove("hidden");
                }
                // return answer
            })

        }
        arrowDateCheck();
        function arrowDateCheck() {
            if (Number(yearDiv.innerHTML >= lastLiturgy.date.getFullYear())) {
                document.getElementById("rightBtn").classList.add("hidden");
            } else {
                document.getElementById("rightBtn").classList.remove("hidden")
            }
            if (Number(yearDiv.innerHTML <= firstLiturgy.date.getFullYear())) {
                document.getElementById("leftBtn").classList.add("hidden");
                document.getElementById("arrowDiv").classList.add("flexReverse");
            } else {
                document.getElementById("leftBtn").classList.remove("hidden");
                document.getElementById("arrowDiv").classList.remove("flexReverse");
            }
        }




        let activeMonthsObject = {};
        document.getElementById("liturgyMonthsContainer").addEventListener("click", (e) => {

            //toggle 'active' classname to clicked button
            if (e.target.localName != "button") { //button or arrow selection

                if (e.target.closest("div").id == "arrowDiv") {
                    switchYear();
                    function switchYear() {

                        const arrowDiv = document.getElementById("arrowDiv");
                        const yearDiv = document.getElementById("yearDiv");
                        const liturgyMonthContainer = document.getElementById("liturgyMonthsContainer");
                        saveButtonMonths(Number(yearDiv.innerHTML))
                        function saveButtonMonths(selectedYear) {
                            let activeMonthsArray = [];

                            liturgyMonthContainer.querySelectorAll("button.month").forEach((btn) => {
                                if (btn.classList.contains("active")) {
                                    activeMonthsArray.push(btn.id);
                                };

                            });
                            activeMonthsObject[Number(selectedYear)] = activeMonthsArray;
                            activeMonthsArray = [];

                        }

                        arrowDiv.classList.toggle("spin");
                        yearDiv.classList.toggle("spin");
                        liturgyMonthContainer.classList.toggle("spin");


                        setTimeout(() => {
                            document.getElementById("liturgyMonthsContainer").classList.toggle("flexReverse");
                            if (e.target.closest("svg").id == "leftBtn") {
                                yearDiv.innerHTML = Number(thisYear - 1);


                                arrowDateCheck();
                            } else {
                                yearDiv.innerHTML = Number(thisYear + 1);
                                arrowDateCheck();
                            }
                            thisYear = Number(yearDiv.innerHTML);
                            monthDateCheck()

                        }, 500);



                        document.querySelectorAll("button.month").forEach(btn => {
                            btn.classList.toggle("spin");
                            setTimeout(() => {
                                btn.classList.remove("active");
                                // {2026:["september","october"]}
                                if (activeMonthsObject.hasOwnProperty(thisYear)) {
                                    activeMonthsObject[thisYear].forEach((monthId) => {
                                        document.getElementById(monthId).classList.add("active")
                                    })
                                    // document.getElementById(activeMonthsObject[2026]).classList.add("active");

                                };

                                // if (activeMonthsObject[thisYear]
                            }, 500);
                        })



                    }

                    arrowDateCheck();
                    //add previously activated buttons

                }
            }
            else {
                e.target.classList.toggle("active");
                // console.log((yearDiv.innerText));
                // console.log(Number(document.getElementById("yearDiv").innerHTML));
                let selectedYear = Number(document.getElementById("yearDiv").innerHTML);
                const clickedMonth = new Date(e.target.id + selectedYear).getMonth();



                //Filter for liturgies for each month (jan = 0 etc, 126 = 2026)
                if (e.target.classList.contains("active")) {

                    const liturgies = allLiturgies.filter(x => x.date.getMonth() == clickedMonth && x.date.getFullYear() == selectedYear)
                    // console.log(liturgies.length);
                    // take each liturgy from array and add to the fullLiturgyPlans array, individually
                    liturgies.forEach(liturgy => {
                        fullLiturgyPlans.push(liturgy);

                        fullLiturgyPlans.sort((a, b) => a.date - b.date);
                    })
                } else {
                    let a = fullLiturgyPlans;
                    let b = a.filter(x => x.date.getMonth() === clickedMonth && x.date.getFullYear() == selectedYear)
                    b.forEach(x => a.splice(a.findIndex(e => e.date.getMonth() === x.date.getMonth()), 1));
                    // console.log(a);
                    fullLiturgyPlans = a;

                    /*
                    var a = [{name:'tc_001'}, {name:'tc_002'}, {name:'tc_003'}],
                    b = a.filter(e => e.name === "tc_001");
                    b.forEach(f => a.splice(a.findIndex(e => e.name === f.name),1));
                    console.log(a);
                    */

                }
                generateFullHymnArticles();
                createDateTitle();
                function createDateTitle() {
                    const dateTitleId = document.getElementById("dateTitle");

                    if (dateTitleId == null) {
                        const firstArrayDate = fullLiturgyPlans[0].date.getDate();
                        const firstArrayMonth = monthNames[fullLiturgyPlans[0].date.getMonth()];
                        const firstArrayYear = fullLiturgyPlans[0].date.getFullYear();
                        const lastArrayDate = fullLiturgyPlans[fullLiturgyPlans.length - 1].date.getDate();
                        const lastArrayMonth = monthNames[fullLiturgyPlans[fullLiturgyPlans.length - 1].date.getMonth()]
                        const lastArrayYear = fullLiturgyPlans[fullLiturgyPlans.length - 1].date.getFullYear();

                        const dateTitle = document.createElement("div");
                        dateTitle.id = "dateTitle";


                        dateTitle.innerHTML = `<p> ${ordinal(firstArrayDate)}   ${firstArrayMonth} - ${ordinal(lastArrayDate)}   ${lastArrayMonth} ${lastArrayYear}</p>`;
                        document.getElementById("pageTitle").insertAdjacentElement("afterend", dateTitle);
                    }
                    else if (fullLiturgyPlans.length == 0) { //if all buttons are unselected, delete datetitle
                        dateTitleId.remove();
                    }
                    else {
                        const firstArrayDate = fullLiturgyPlans[0].date.getDate();
                        const firstArrayMonthNumber = fullLiturgyPlans[0].date.getMonth();
                        const firstArrayMonth = monthNames[firstArrayMonthNumber];
                        const firstArrayYear = fullLiturgyPlans[0].date.getFullYear();
                        const lastArrayDate = fullLiturgyPlans[fullLiturgyPlans.length - 1].date.getDate();
                        const lastArrayMonthNumber = fullLiturgyPlans[fullLiturgyPlans.length - 1].date.getMonth();
                        const lastArrayMonth = monthNames[lastArrayMonthNumber];
                        const lastArrayYear = fullLiturgyPlans[fullLiturgyPlans.length - 1].date.getFullYear();
                        const firstArrayOccasion = fullLiturgyPlans[0].occasion;
                        const lastArrayOccasion = fullLiturgyPlans[fullLiturgyPlans.length - 1].occasion;
                        const firstArrayYearLetter = fullLiturgyPlans[0].year;
                        const lastArrayYearLetter = fullLiturgyPlans[fullLiturgyPlans.length - 1].year;

                        // console.log(lastArrayMonthNumber - firstArrayMonthNumber - fullLiturgyPlans.length);
                        const multiplier = (lastArrayYear - firstArrayYear) * 11;
                        const activeMonthButtons = document.getElementById("liturgyMonthsContainer").querySelectorAll("button.month.active").length;
                        // console.log(fullLiturgyPlans);


                        if (lastArrayMonthNumber - firstArrayMonthNumber - activeMonthButtons + multiplier == -1) { //if selected months are consecutive
                            if (lastArrayYear == firstArrayYear) {
                                dateTitleId.innerHTML =
                                    `<p> ${ordinal(firstArrayDate)}   ${firstArrayMonth} - ${ordinal(lastArrayDate)}   ${lastArrayMonth} ${lastArrayYear}</p>`
                            } else {
                                dateTitleId.innerHTML =
                                    `<p> ${ordinal(firstArrayDate)}   ${firstArrayMonth} ${firstArrayYear} - ${ordinal(lastArrayDate)}   ${lastArrayMonth} ${lastArrayYear}</p>`
                            }
                            const liturgyOccasion = document.createElement("p");
                            if (firstArrayYearLetter == lastArrayYearLetter) {
                                liturgyOccasion.textContent = `${firstArrayOccasion} - ${lastArrayOccasion}: Year ${firstArrayYearLetter}`
                            }
                            document.querySelector("#dateTitle p").insertAdjacentElement("afterend", liturgyOccasion);
                        } else {

                            function getMonths() {
                                const activatedLiturgyMonths = [];
                                const activeMonths = document.getElementById("liturgyMonthsContainer").querySelectorAll("button.month.active");
                                activeMonths.forEach((plan) => {
                                    activatedLiturgyMonths.push(plan.innerText)
                                })

                                let text = "<p>";
                                activatedLiturgyMonths.forEach((month, idx) => {

                                    if (idx == activatedLiturgyMonths.length - 1) {
                                        text += "& " + month;
                                    } else {
                                        text += month + " " /* '+=' add to text */
                                    }


                                })
                                /*add year*/
                                if (firstArrayYear == lastArrayYear) {
                                    text += " " + firstArrayYear;
                                }
                                text += "</p>";


                                return text;

                            }
                            dateTitleId.innerHTML = getMonths();


                        }
                    }//update datetitle rather than creating new
                }
            }
        })
    }
}



function checkAndPopulateInstrumentals(number) {
    const futureContent = wrapper.querySelectorAll('.futureServices li.hymnOccasion')
    // console.log(nextLiturgy[number].instrumental.length);

    if (nextLiturgy[number].instrumental !== undefined) {

        const instrumentalsDiv = document.createElement('div')
        instrumentalsDiv.classList.add('futureHymnsOpen', 'extras_future')
        const instrumentalsTitle = document.createElement('h2')



        // document.createTextNode('Choir Extras');
        const list = document.createElement('ul');
        instrumentalsDiv.appendChild(instrumentalsTitle).appendChild(document.createTextNode('Choir Extras'));
        // .appendChild(document.createElement('h2'));
        const newFile = instrumentalsDiv.appendChild(list)
        newFile;
        nextLiturgy[number].instrumental.forEach((hymn, idx) => {

            const createLi = document.createElement('li')
            const createH6 = document.createElement('h6')
            const createH4 = document.createElement('h4')
            const refText = document.createTextNode(hymn.hymnNumber)
            const titleText = document.createTextNode(hymn.title)

            newFile.appendChild(createLi).append(createH6, createH4);
            createH6.appendChild(refText)
            createH4.appendChild(titleText)
        })
        instrumentalsDiv.append(newFile);
        futureContent[number - 1].appendChild(instrumentalsDiv);
    }



}

function addElement(addOrRemove, number) {
    const futureContent = wrapper.querySelectorAll('.futureServices li.hymnOccasion')
    const hymnsObjectArray = (allLiturgies.filter(x => x.date > todaysDate)[number].hymn);
    const obj = Object.values(hymnsObjectArray);
    if (addOrRemove === 'add') {
        const newDiv = document.createElement("div");
        newDiv.classList.add('futureHymnsOpen')
        console.log(obj);

        obj.forEach((hymn, idx) => {

            // create a new div element
            const newH4 = document.createElement('h4');
            const newH6 = document.createElement('h6');
            // and give it some content 

            // console.log(allLiturgies.filter(x => x.date > todaysDate)[number].hymn[idx]);
            // console.log(allLiturgies.filter(x => x.date > todaysDate)[number].hymn);
            // console.log(hymn.title);

            if (hymn) {
                const hymnText = hymn.title;
                const newContent = document.createTextNode(hymnText);
                newH4.appendChild(newContent);
                const hymnRef = hymn.hymnNumber
                newH6.appendChild(document.createTextNode(hymnRef));


            } else {
                const hymnText = "unloaded";
                const newContent = document.createTextNode(hymnText);
                newH4.appendChild(newContent);
                const hymnRef = "unloaded";
                newH6.appendChild(document.createTextNode(hymnRef));
            }



            // add the text node to the newly created div

            newDiv.appendChild(newH6)
            newDiv.appendChild(newH4)
            // add the newly created element and its content into the DOM

        })

        futureContent[number - 1].appendChild(newDiv);

        const futurePsalm = allLiturgies.filter(x => x.date > todaysDate)[number].psalm;
        if (document.querySelector(`#hymnOccasion${number - 1} details`) === null && futurePsalm !== undefined) {
            addPsalm(futurePsalm, `#hymnOccasion${number - 1} .futureHymnsOpen`, ".futureHymnsOpen h6")
        }
        checkAndPopulateInstrumentals(number);

    } else {
        // const newDiv = wrapper.querySelectorAll(futureContent);

        const allCreatedDivs = futureContent[number - 1].querySelectorAll('.futureHymnsOpen');
        allCreatedDivs.forEach((div) => { futureContent[number - 1].removeChild(div) });
        // futureContent[number].removeChild(futureContent[number].querySelector('.extras_future'));

        // const futurePsalm = allLiturgies.filter(x => x.date > todaysDate)[number].psalm;
        // console.log(futureContent[number - 1])

        //     const element = futureContent[number - 1].querySelector('.futureHymnsOpen'); 
        // //     while (element.firstChild && element.firstChild !== ofType(h4) ) {
        //         element.remove();
        // //     }
    }
}



function futureHymnsSection() {
    //open/close up hymn list in future hymns
    liturgyPlan.querySelector(".futureServices ul").addEventListener("click", (e) => {

        const targetFirstClass = Number(e.target.classList[0])
        const closestDivFirstClass = e.target.closest('div').classList[0]
        // const title = nextLiturgy[Number(e.target.classList[0]) + 1].occasion

        if (e.target.closest('div').classList.contains('futureServices')) {

            const activeTitle = wrapper.querySelectorAll('.futureServices li')
            if (e.target.closest('li').classList[1] !== 'active') {

                e.target.closest('li').classList.add('active');


                addElement('add', targetFirstClass + 1);
            } else {

                addElement('remove', targetFirstClass + 1);
                e.target.closest('li').classList.remove('active');
            }

        }
        //further open hymns if selected

        else if (e.target.closest("div").classList.contains("futureHymnsOpen") && e.target.closest("details") === null) {
            // console.log(e.target.closest("details"));




            // liturgyPlan.querySelector(".futureServices ul").addEventListener("click", (e) => {
            // console.log(allLiturgies.filter(x => x.date > todaysDate)[Number(e.target.closest('li.active').id.slice(12)) + 1].hymn);

            allHymns = originalHymns;
            allHymns = allLiturgies.filter(x => x.date > todaysDate)[Number(e.target.closest('li.active').id.slice(12)) + 1].hymn;


            const chosenLiturgy = allLiturgies.filter(x => x.date > todaysDate)[Number(e.target.closest('li.active  ').id.slice(12)) + 1];
            if (chosenLiturgy.instrumental != undefined) {
                allHymns = allHymns.concat(chosenLiturgy.instrumental);
            }
            count = 0;

            // nextLiturgy = allLiturgies.filter(x => x.date >= todaysDate);
            hymnSelect();
            wrapper.querySelector(".liturgyPlan").classList.add("hidden");
            togglePanels();

            // })
        }
    });

}




//next liturgy will change after 10:30am
// todaysDate.setMinutes(30);
// todaysDate.setSeconds(0);
// todaysDate.setHours(10);
// todaysDate.setMilliseconds(0);


const originalHymns = allHymns;
function instrumentalSection() {
    // Add 'Extras' title and additional hymns if 'instrumental' hymn is added to 'current liturgy

}



wrapper.querySelector(".acclamations").addEventListener("click", function (e) {

    massTitle = e.target.textContent;

    allHymns = originalHymns;
    allHymns = allAcclamationSettings[e.target.closest("li").classList.value].acclamation;
    // console.log(allHymns);

    count = 0;
    hymnSelect();
    wrapper.querySelector(".liturgyPlan").classList.add("hidden");
    togglePanels();
});

wrapper.querySelector(".liturgyContents.hymns.selected").addEventListener("click", function () {
    allHymns = originalHymns;
    if (nextLiturgy[0].instrumental == undefined) { allHymns = (nextLiturgy[0].hymn) } else {
        // allHymns = (nextLiturgy[0].hymn).concat(nextLiturgy[0].instrumental);
        allHymns = Object.assign((nextLiturgy[0].hymn), (nextLiturgy[0].instrumental));
    }

    // .concat(nextLiturgy[0].instrumental);
    count = 0;
    hymnSelect();
    wrapper.querySelector(".liturgyPlan").classList.add("hidden");
    togglePanels();
});
wrapper.querySelector(".openLiturgyPlan").addEventListener("click", function () {
    wrapper.querySelector(".liturgyPlan").classList.remove("hidden");
    togglePanels();
});
wrapper.querySelector(".allHymns").addEventListener("click", function () {
    allHymns = originalHymns;
    hymnSelect();
    wrapper.querySelector(".liturgyPlan").classList.add("hidden");
    togglePanels();
});

if (nextLiturgy[0] !== undefined) {

    wrapper.querySelector("#nextDate").textContent = ordinal(nextLiturgy[0].date.toLocaleDateString(undefined, { day: "numeric" })) + " of " + nextLiturgy[0].date.toLocaleDateString(undefined, { month: "long" });
    wrapper.querySelector("#nextOccasion").textContent = nextLiturgy[0].occasion;
    let x = 0;

    //populate hymn titles with nexthymn object
    const liturgyHymnObject = nextLiturgy[0].hymn
    // console.log(Object.keys(liturgyHymnObject));
    // console.log(Object.entries(liturgyHymnObject));
    Object.entries(liturgyHymnObject).forEach((hymn, idx) => {

        const hymnText = wrapper.querySelector(`#hymn${idx}`);
        const hymnRef = wrapper.querySelector(`#hymnReference${idx}`);
        const hymnPosition = wrapper.querySelector(`#hymnPosition${idx}`)
        if (hymn[1]) {
            hymnPosition.textContent = Object.keys(liturgyHymnObject)[idx]
            hymnText.textContent = hymn[1].title;
            hymnRef.textContent = hymn[1].hymnNumber;
        } else {
            hymnText.textContent = "Undefined"; ``
            hymnRef.textContent = "Undefined";
        }
        x++;

    })
    //unhide blank title & title ref numbers
    const nextHymnArray = wrapper.querySelectorAll('#nextHymns h6');
    nextHymnArray.forEach((hymn, idx) => {
        hymn.classList.remove('hidden');
        wrapper.querySelectorAll('#nextHymns h4')[idx].classList.remove('hidden');

    })
    //hide blank titles and title reference numbers
    for (let index = x; index < nextHymnArray.length; index++) {
        const element = wrapper.querySelectorAll('#nextHymns h6')[index];
        const element2 = wrapper.querySelectorAll('#nextHymns h4')[index];
        element.classList.add('hidden');
        element2.classList.add('hidden');
    }

    // if (nextLiturgy[0].hymn.length > 0) {
    //     wrapper.querySelector("#hymn1").textContent = nextLiturgy[0].hymn[0].title;
    //     wrapper.querySelector("#hymnReference1").textContent = nextLiturgy[0].hymn[0].hymnNumber;
    // }
    // else if (nextLiturgy[0].hymn.length > 1) {
    //     wrapper.querySelector("#hymn2").textContent = nextLiturgy[0].hymn[1].title;
    //     wrapper.querySelector("#hymnReference2").textContent = nextLiturgy[0].hymn[1].hymnNumber;
    // }
    // else if (nextLiturgy[0].hymn.length > 2) {
    //     wrapper.querySelector("#hymn3").textContent = nextLiturgy[0].hymn[2].title;
    //     wrapper.querySelector("#hymnReference3").textContent = nextLiturgy[0].hymn[2].hymnNumber;
    // }
    // else if (nextLiturgy[0].hymn.length > 3) {
    //     wrapper.querySelector("#hymn4").textContent = nextLiturgy[0].hymn[3].title;
    //     wrapper.querySelector("#hymnReference4").textContent = nextLiturgy[0].hymn[3].hymnNumber;
    // }
    // else if (nextLiturgy[0].hymn.length > 4) {
    //     wrapper.querySelector("#hymn5").textContent = nextLiturgy[0].hymn[4].title;
    //     wrapper.querySelector("#hymnReference5").textContent = nextLiturgy[0].hymn[4].hymnNumber;
    // }
    // else if (nextLiturgy[0].hymn.length > 5) {
    //     wrapper.querySelector("#hymn6").textContent = nextLiturgy[0].hymn[5].title;
    //     wrapper.querySelector("#hymnReference6").textContent = nextLiturgy[0].hymn[5].hymnNumber;
    // }
    // else if (nextLiturgy[0].hymn.length > 6) {
    //     wrapper.querySelector("#hymn7").textContent = nextLiturgy[0].hymn[6].title;
    //     wrapper.querySelector("#hymnReference7").textContent = nextLiturgy[0].hymn[6].hymnNumber;
    // }
    // else if (nextLiturgy[0].hymn.length > 7) {
    //     wrapper.querySelector("#hymn8").textContent = nextLiturgy[0].hymn[7].title;
    //     wrapper.querySelector("#hymnReference8").textContent = nextLiturgy[0].hymn[7].hymnNumber;
    // }
    // else if (nextLiturgy[0].hymn.length > 8) {
    //     wrapper.querySelector("#hymn9").textContent = nextLiturgy[0].hymn[8].title;
    //     wrapper.querySelector("#hymnReference9").textContent = nextLiturgy[0].hymn[8].hymnNumber;
    // }
    //unhide 'extras' title, if 'instrumental' category is included in 'Liturgy' file of 'nextliturgy'.
    const instrumentalTitle = document.querySelector('.Offextras')
    if (nextLiturgy[0].instrumental !== undefined) {
        instrumentalTitle.classList.remove('hidden');
        populateInstrumentals();
    }
    //populate hymn titles with nexthymn object
    function populateInstrumentals() {
        const instrumentalOptions = Object.values(nextLiturgy[0].instrumental); // {entrance: "blah", offertory: "blah"}
        // console.log(instrumentalOptions)
        // console.log(instrumentalOptions[0]);


        instrumentalOptions.forEach((hymn, idx) => {
            const hymnText = wrapper.querySelector(`#extra${idx}`);
            const hymnRef = wrapper.querySelector(`#extraReference${idx}`);
            if (instrumentalOptions[idx]) {
                hymnRef.textContent = instrumentalOptions[idx].hymnNumber;
                hymnText.textContent = instrumentalOptions[idx].title;
            } else {
                hymnText.textContent = "Undefined"
                hymnRef.textContent = "___";
            }
        })


    }

    // if (nextLiturgy[0].instrumental) {
    //     if (nextLiturgy[0].instrumental.length <= 1) {
    //         wrapper.querySelector("#extra1").textContent = nextLiturgy[0].instrumental[0].title;
    //         wrapper.querySelector("#extraReference1").textContent = nextLiturgy[0].instrumental[0].hymnNumber;
    //     }
    //     else if (nextLiturgy[0].hymn.length <= 2) {
    //         wrapper.querySelector("#extra2").textContent = nextLiturgy[0].instrumental[1].title;
    //         wrapper.querySelector("#extraReference2").textContent = nextLiturgy[0].instrumental[1].hymnNumber;
    //     }
    //     else if (nextLiturgy[0].hymn.length <= 2) {
    //         wrapper.querySelector("#extra3").textContent = nextLiturgy[0].instrumental[2].title;
    //         wrapper.querySelector("#extra3").textContent = nextLiturgy[0].instrumental[2].hymnNumber;
    //     }
    // }
}


var testDate = new Date().toLocaleDateString(undefined, { day: "numeric" });

// document.querySelector("#test").textContent = ordinal(testDate)
// allLiturgies[0].date + " - " + allLiturgies[0].occasion;
// document.querySelector("#test2").textContent = todaysDate;
// document.querySelector("#test3").textContent = nextLiturgy[0].date.toDateString();

function ordinal(day) { //add 'st','nd','rd' or 'th' to date
    let nth;
    switch (day % 10) {
        case 1:
            nth = "st";
            break;
        case 2:
            nth = "nd";
            break;
        case 3:
            nth = "rd";
            break;

        default:
            nth = "th"
            break;
    }
    if (day >= 4 && day <= 20) {
        nth = "th";
    }
    return day + nth;
}



// }

// 
// grabHymnObjectTest([{ "extra 3": "silent night" }, "Of the glorious body telling", ["taste & see", "ubi caritas"], ["taste & see", "ubi caritas"], "brother sister let me serve you"])
function grabHymnObject(hymnTitleArray) {
    // console.log(hymnTitleArray);

    //return array of hymn objects (up to 8) depending on how many are requested in 'new liturgy'

    if (hymnTitleArray !== undefined && hymnTitleArray !== "") {
        var hymns = [];
        let hymnObject = {};

        const hymnOccasion = ["Entrance", "Offertory", "Communion", "Ressesional"]
        let x;
        let y = 0;
        hymnTitleArray.forEach((input, idx) => {



            if (Object.prototype.toString.call(input) == "[object String]") {

                const hymn = allHymns.filter(x => (x.title.toLowerCase().replace(/,/g, "") == input.toLowerCase().replace(/,/g, "")))[0];
                if (typeof x == "number") {
                    hymnObject[hymnOccasion[x]] = hymn
                    x++;
                } else {
                    hymnObject[hymnOccasion[idx]] = hymn
                }
                // console.log(idx) ;
                // console.log(x);


            }

            else if (Object.prototype.toString.call(input) == "[object Array]") {

                input.forEach((input, index) => {

                    const hymn = allHymns.filter(x => (x.title.toLowerCase().replace(/,/g, "") == input.toLowerCase().replace(/,/g, "")))[0];
                    if (typeof x == "number") {
                        hymnObject[`${hymnOccasion[x]} ${[index + 1]}`] = hymn;

                    } else {
                        hymnObject[`${hymnOccasion[idx]} ${[index + 1]}`] = hymn

                    }
                })
                if (typeof x == "number") { x++; }
            }

            else if (Object.prototype.toString.call(input) == "[object Object]") {

                const hymn = allHymns.filter(x => (x.title.toLowerCase().replace(/,/g, "") == Object.entries(input)[0][1].toLowerCase().replace(/,/g, "")))[0];

                hymnObject[Object.entries(input)[0][0]] = hymn;
                x = idx - y;
                y++;

                // console.log(x);

            }

        })
        // console.log(hymnObject);
        return hymnObject;
    }
}
function grabInstrumentalObject(hymnTitleArray) {
    // console.log(hymnTitleArray);

    //return array of hymn objects (up to 8) depending on how many are requested in 'new liturgy'

    if (hymnTitleArray !== undefined && hymnTitleArray !== "") {
        var hymns = [];
        let hymnObject = {};

        // const hymnOccasion = ["Entrance", "Offertory", "Communion", "Ressesional"]
        let x;
        let y = 0;
        hymnTitleArray.forEach((input, idx) => {
            const hymnOccasion = `Optional${idx}`



            if (Object.prototype.toString.call(input) == "[object String]") {

                const hymn = allHymns.filter(x => (x.title.toLowerCase().replace(/,/g, "") == input.toLowerCase().replace(/,/g, "")))[0];
                if (typeof x == "number") {
                    hymnObject[hymnOccasion] = hymn
                    x++;
                } else {
                    hymnObject[hymnOccasion] = hymn
                }
                // console.log(idx) ;
                // console.log(x);


            }

            else if (Object.prototype.toString.call(input) == "[object Array]") {

                input.forEach((input, index) => {

                    const hymn = allHymns.filter(x => (x.title.toLowerCase().replace(/,/g, "") == input.toLowerCase().replace(/,/g, "")))[0];
                    if (typeof x == "number") {
                        hymnObject[`${hymnOccasion} ${[index + 1]}`] = hymn;

                    } else {
                        hymnObject[`${hymnOccasion} ${[index + 1]}`] = hymn

                    }
                })
                if (typeof x == "number") { x++; }
            }

            else if (Object.prototype.toString.call(input) == "[object Object]") {

                const hymn = allHymns.filter(x => (x.title.toLowerCase().replace(/,/g, "") == Object.entries(input)[0][1].toLowerCase().replace(/,/g, "")))[0];

                hymnObject[Object.entries(input)[0][0]] = hymn;
                x = idx - y;
                y++;

                // console.log(x);

            }

        })
        // console.log(hymnObject);
        return hymnObject;
    }
}




count = 0;
let start;

function dragButtonsStartingPosition(e) {
    start = Math.floor(e.y);
    wrapper.addEventListener("pointermove", dragButtons);
}
function dragButtons(e) {
    // addClassOpenToButton("remove");
    // container.removeEventListener("click", addClassOpenToButton);



    if (Math.floor(e.y) > start) {


        count--;
        if (count == -1) {
            count = allHymns.length - 1;
        }
        start = Math.floor(e.y);


        scroll(e);

        setTimeout(() => {
            hymnSelect()
        }, scrollSpeed);



    }
    if (Math.floor(e.y) < start) {
        count++;
        if (count == allHymns.length) {
            count = 0;
        }
        scroll(e);

        setTimeout(() => {
            hymnSelect()
        }, scrollSpeed);
        start = Math.floor(e.y);
    }
}
function endOfTouch() {

    wrapper.removeEventListener("pointermove", dragButtons);

    setTimeout(() => {//prevent click on pointerup
        // wrapper.addEventListener("click", addClassOpenToButton);
    }, 100);
}

//up & down buttons
document.querySelectorAll("button.up, button.down").forEach(btn => {
    btn.addEventListener("click", (e) => {
        // console.log(e.target)

        if (e.target.closest('button').classList == "up") {

            count--;
            if (count == -1) {
                count = allHymns.length - 1;
            }
        }
        else {
            count++;
            if (count == allHymns.length) {
                count = 0;
            }
        }
        scroll(e);

        setTimeout(() => {
            hymnSelect()
        }, scrollSpeed);
    })
})


function hymnSelect() { //populate titles based upon 'count' number//
    allHymns = Object.values(allHymns)
    if (allHymns[count]) {
        var title = allHymns[count].title;
    } else {
        title = "unprepaired"
    }
    document.querySelector("#panel1_title").textContent = title;
    if (Object.values(allHymns)[Object.values(allHymns).length - 1] !== undefined) {
        var lastHymn = Object.values(allHymns)[Object.values(allHymns).length - 1].title;
    }
    else { lastHymn = "unprepaired" }
    switch (allHymns.length) {
        case 1:
            var secondToLastHymn = title;
            var thirdToLastHymn = title;
            var lastHymn = title;
            break;

        case 2:
            var secondToLastHymn = allHymns[allHymns.length - 2].title; //Here we bring you
            var thirdToLastHymn = title;
            break;

        default:
            if (allHymns[allHymns.length - 2] !== undefined) {
                var secondToLastHymn = allHymns[allHymns.length - 2].title;
            }// Silent night
            if (allHymns[allHymns.length - 3] !== undefined) {
                var thirdToLastHymn = allHymns[allHymns.length - 3].title;
            } // Silent night
            break;
    }

    // if (allHymns.length < 2){var secondToLastHymn = "undefined"}
    // else{
    // var secondToLastHymn = allHymns[allHymns.length - 2].title; //Here we bring you


    // var thirdToLastHymn = allHymns[allHymns.length - 3].title; // Silent night



    //top 2 titles//
    if (count == 0) {

        document.querySelector("#prepanel1_title").textContent = lastHymn;
        document.querySelector("#prepanel0_title").textContent = secondToLastHymn;
        document.querySelector("#prepanelTop_title").textContent = thirdToLastHymn;
    }
    else {
        if (allHymns[count - 1] !== undefined) {
            document.querySelector("#prepanel1_title").textContent = allHymns[count - 1].title;
        }
        if (count == 1) {
            document.querySelector("#prepanel0_title").textContent = lastHymn;
            document.querySelector("#prepanelTop_title").textContent = secondToLastHymn;
        }
        else {
            document.querySelector("#prepanel0_title").textContent = allHymns[count - 2].title;
            if (count == 2) {
                document.querySelector("#prepanelTop_title").textContent = lastHymn;
            }
            else {
                document.querySelector("#prepanelTop_title").textContent = allHymns[count - 3].title;
            }
        }
    }

    //bottom 3 tittles//
    if (count == allHymns.length - 1 && allHymns.length > 1) {
        document.querySelector("#prepanel2_title").textContent = allHymns[0].title;
        document.querySelector("#prepanel3_title").textContent = allHymns[1].title;
        if (allHymns[2] !== undefined) {
            document.querySelector("#prepanelBottom_title").textContent = allHymns[2].title;
        }
    }
    else if (allHymns.length > 1) {
        if (allHymns[count + 1] !== undefined) {
            document.querySelector("#prepanel2_title").textContent = allHymns[count + 1].title;
        }
        if (count == allHymns.length - 2) {
            document.querySelector("#prepanel3_title").textContent = allHymns[0].title;
            document.querySelector("#prepanelBottom_title").textContent = allHymns[1].title;
        }
        else {
            if (allHymns[count + 2] !== undefined) {
                document.querySelector("#prepanel3_title").textContent = allHymns[count + 2].title;
            }
            if (count == allHymns.length - 3) {
                document.querySelector("#prepanelBottom_title").textContent = allHymns[0].title;
            } else {
                document.querySelector("#prepanelBottom_title").textContent = allHymns[count + 3].title;
            }
        }
    }
    // document.querySelector(".countVisual").textContent = count; //debugging//

}






accordion.addEventListener("click", (e) => {




    const activePanel = e.target.closest(".accordion_panel");
    const specificClick = e.target.closest(".closePanel");
    const audioButton = e.target.closest(".audioSelection")
    title = allHymns[count].title;
    // console.log(e.target.closest("#panel1_trigger").innerText);
    // console.log(e.target.firstElementChild.innerText);
    // console.log(e.target.innerText);
    // console.log(allHymns[count].vocalPart);





    if (!activePanel) return;
    if (specificClick) {
        closeAccordion(specificClick);
    }
    else if (audioButton) {

        let filename;
        const allLights = audioButton.parentElement.parentElement.querySelectorAll(".audioCategory__light");
        const accordionContent = audioButton.parentElement.parentElement.parentElement;
        const accTitle = accordionContent.parentElement.parentElement.firstElementChild.firstElementChild.firstElementChild.firstElementChild.innerText; //holy holy etc
        if (allHymns[count].vocalPart[e.target.innerText] == undefined) {

            filename = allHymns[count].vocalPart[e.target.innerText.toLowerCase()];
        } else {

            filename = allHymns[count].vocalPart[e.target.innerText]
        }
        // console.log(allHymns[count].vocalPart[e.target.innerText]);


        let partTitle = audioButton.innerHTML;
        // partTitle = partTitle.toUpperCase();

        // let chosenAcc = 



        const audioDescription = title + " - " + partTitle;
        // const filename = "./audio/" + title.toLowerCase() + "/" + title.toLowerCase()/*.replace(/ /g, "")*/ + " - " + partTitle.toLowerCase() + ".mp3";
        // const filename = allAcclamationSettings[0].acclamation[0].vocalPart[partTitle.toLowerCase()];
        const objKey = e.target.closest("button").textContent

        // const filename = allHymns[count].vocalPart[objKey.toLowerCase()];




        // ./audio/gloria/gloria - melody.mp3
        // if (document.querySelector(".liturgyPlan button").classList.contains("selected") || document.querySelector(".liturgyPlan .acclamationsTitle").classList.contains("selected")) {
        //     filename = "./audio/" + "hymns/" + title.toLowerCase() + "/" + title.toLowerCase()/*.replace(/ /g, "")*/ + " - " + partTitle.toLowerCase() + ".mp3";


        // } else {
        //     filename = "./audio/" + "acclamations/" + massTitle.toLowerCase() + "/" + title.toLowerCase() + "/" + massTitle.toLowerCase() + " - " + title.toLowerCase()/*.replace(/ /g, "")*/ + " - " + partTitle.toLowerCase() + ".mp3";

        // }


        //  filename = "not happening"
        // }

        document.querySelector("#mediaPlayer__light").removeAttribute("class");
        // document.querySelector("#title").removeAttribute("class");
        // console.log(audioButton.parentElement.firstElementChild);



        for (let index = 0; index < allLights.length; index++) {
            const element = allLights[index];
            element.classList.remove("selected");

        }
        //add selection light to vocal part
        audioButton.parentElement.firstElementChild.classList.add("selected");

        /* Add selection light to Media Player button */
        accordionContent.querySelector("#mediaPlayer__light").classList.add("selected", audioButton.innerHTML.toLowerCase());

        //Add audio file + audio description
        accordionContent.querySelector("audio").setAttribute("src", filename);
        accordionContent.querySelector("#mediaPlayer__description").textContent = audioDescription;
        // switch (audioButton.innerHTML) {
        //     // case capitalize(Object.keys(allHymns[0].vocalPart)[0]):
        //     case "Satb" || "Sab":

        //         /* Add selection light to SATB button */
        //         audioButton.parentElement.querySelector(".satb").classList.add("selected");
        //         /* Add selection light to Media Player button */
        //         accordionContent.querySelector("#mediaPlayer__light").classList.add("selected", "satb");
        //         //Add audio file + audio description
        //         accordionContent.querySelector("audio").setAttribute("src", filename);
        //         accordionContent.querySelector("#mediaPlayer__description").textContent = audioDescription;

        //         break;
        //     // case capitalize(Object.keys(allHymns[0].vocalPart)[1]):
        //     case "Melody":
        //         /* Add selection light to SATB button */
        //         audioButton.parentElement.querySelector(".melody").classList.add("selected");
        //         /* Add selection light to Media Player button */
        //         accordionContent.querySelector("#mediaPlayer__light").classList.add("selected", "melody");
        //         //Add audio file + audio description
        //         accordionContent.querySelector("audio").setAttribute("src", filename);
        //         accordionContent.querySelector("#mediaPlayer__description").textContent = audioDescription;

        //         break;
        //     // case capitalize(Object.keys(allHymns[0].vocalPart)[2]):
        //     case "Alto":
        //         /* Add selection light to SATB button */
        //         audioButton.parentElement.querySelector(".alto").classList.add("selected");
        //         /* Add selection light to Media Player button */
        //         accordionContent.querySelector("#mediaPlayer__light").classList.add("selected", "alto");
        //         //Add audio file + audio description
        //         accordionContent.querySelector("audio").setAttribute("src", filename);
        //         accordionContent.querySelector("#mediaPlayer__description").textContent = audioDescription;

        //         break;
        //     // case capitalize(Object.keys(allHymns[0].vocalPart)[3]):
        //     case "Tenor":
        //         /* Add selection light to SATB button */
        //         audioButton.parentElement.querySelector(".tenor").classList.add("selected");
        //         /* Add selection light to Media Player button */
        //         accordionContent.querySelector("#mediaPlayer__light").classList.add("selected", "tenor");
        //         //Add audio file + audio description
        //         accordionContent.querySelector("audio").setAttribute("src", filename);
        //         accordionContent.querySelector("#mediaPlayer__description").textContent = audioDescription;

        //         break;
        //     // case capitalize(Object.keys(allHymns[0].vocalPart)[4]):
        //     case "Bass":
        //         /* Add selection light to SATB button */
        //         audioButton.parentElement.querySelector(".bass").classList.add("selected");
        //         /* Add selection light to Media Player button */
        //         accordionContent.querySelector("#mediaPlayer__light").classList.add("selected", "bass");
        //         //Add audio file + audio description
        //         accordionContent.querySelector("audio").setAttribute("src", filename);
        //         accordionContent.querySelector("#mediaPlayer__description").textContent = audioDescription;

        //         break;
        //     // case capitalize(Object.keys(allHymns[0].vocalPart)[5]):
        //     case "Piano":
        //         /* Add selection light to SATB button */
        //         audioButton.parentElement.querySelector(".piano").classList.add("selected");
        //         /* Add selection light to Media Player button */
        //         accordionContent.querySelector("#mediaPlayer__light").classList.add("selected", "piano");
        //         //Add audio file + audio description
        //         accordionContent.querySelector("audio").setAttribute("src", filename);
        //         accordionContent.querySelector("#mediaPlayer__description").textContent = audioDescription;

        //         break;

        //     default:
        //         break;
        // }
    }

    else {
        toggleAccordion(activePanel);
    }
})

function toggleAccordion(panelToActivate) {
    const buttons = panelToActivate.parentElement.querySelectorAll("button");
    const contents = panelToActivate.parentElement.querySelectorAll(".accordion_content");
    const panels = panelToActivate.parentElement.querySelectorAll(".accordion_panel");
    const panel1 = document.querySelector(".accordion_panel");
    const headings = panelToActivate.parentElement.querySelectorAll(".panel_heading");
    const prepanels = panelToActivate.parentElement.parentElement.querySelectorAll(".prepanel");

    //choose panels to active based on Object info
    if (panelToActivate.id == "panel1") {

        wrapper.querySelectorAll("button.up, button.down").forEach(btn => {
            btn.classList.add("hidden");

        })

        panelToActivate.parentElement.parentElement.lastElementChild.classList.add("hidden"); //hide hymn selection buttons
        panelToActivate.classList.add("open"); // open 1st panel to add filter effect
        if (allHymns[count].sheetMusic.length == 0) {
            panelToActivate.parentElement.querySelector("#panel2").classList.add("hidden");
        } else { panelToActivate.parentElement.querySelector("#panel2").classList.remove("hidden"); }

        if (Object.keys(allHymns[count].vocalPart).length == 0) {
            panelToActivate.parentElement.querySelector("#panel3").classList.add("hidden");
        } else {
            panelToActivate.parentElement.querySelector("#panel3").classList.remove("hidden");

        }

        if (!allHymns[count].video) {
            panelToActivate.parentElement.querySelector("#panel4").classList.add("hidden");
        } else { panelToActivate.parentElement.querySelector("#panel4").classList.remove("hidden"); }

        if (allHymns[count].lyrics) {
            panelToActivate.parentElement.querySelector("#panel5").classList.remove("hidden");
        } else { panelToActivate.parentElement.querySelector("#panel5").classList.add("hidden"); }

        const populatedPanels = panelToActivate.parentElement.querySelectorAll(".accordion_panel");
        for (let index = 0; index < populatedPanels.length; index++) {
            const element = populatedPanels[index].classList.add("accordion_open");
        }
        panelToActivate.querySelector("#firstX").classList.remove("hidden");//add 'x' to 1st panel

        //blur out background panels when accordion opens//
        for (let index = 0; index < prepanels.length; index++) {
            const element = prepanels[index];
            element.classList.add("backgroundpanels");
        }


        for (let index = 0; index < panels.length; index++) { //add margin-top to panels once open
            const element = panels[index];
            const otherElement = headings[index];
            element.classList.add("plusGap");//adding margin-top to panels
            otherElement.classList.add("visible");//visibility for headings
        }
        // panelToActivate.classList.add("open"); 
    }
    //fully open selected panel
    else {

        switch (panelToActivate.id) {
            case "panel2":
                panelToActivate.lastElementChild.firstElementChild.setAttribute("src", allHymns[count].sheetMusic);
                break;
            case "panel3":
                const allListItems = panelToActivate.lastElementChild.firstElementChild.querySelectorAll("li");


                for (let index = 0; index < allListItems.length; index++) { //remove any lingering audio parts
                    const element = allListItems[index];
                    element.classList.remove("visible");
                }


                for (let index = 0; index < Object.keys(allHymns[count].vocalPart).length; index++) { //populate audio parts
                    const element = allListItems[index];

                    element.classList.add("visible");
                    element.lastElementChild.innerHTML = capitalize(Object.keys(allHymns[count].vocalPart)[index]);


                }
                document.querySelector(".wrapper").classList.toggle("restrictHeight");
                break;
            case "panel4":
                panelToActivate.lastElementChild.firstElementChild.setAttribute("src", allHymns[count].video);
                break;

            case "panel5":
                // document.querySelector("div.wrapper").classList.remove("restrictHeight")
                document.getElementById("panel5").classList.add("expand");
                // const content = document.createTextNode(allHymns[count].title)
                // const updatedContent = document.createElement('h1').appendChild(content)
                // const currentDiv = document.getElementById("panel5_content")
                // currentDiv.append(updatedContent);
                addElement("div", "", "panel5_content");
                document.getElementById("panel5").lastElementChild.lastElementChild.id = "lyrics";
                addElement("h1", allHymns[count].title, "lyrics");

                allHymns[count].lyrics.forEach((verse, idx) => {
                    addElement("h2", `Verse ${idx + 1}`, "lyrics")
                    addElement("p", allHymns[count].lyrics[idx], "lyrics")
                })
                break;

            default:
                break;
        }
        function addElement(elementType, text, divID) {
            // create a new div element
            const newDiv = document.createElement(elementType);

            // and give it some content
            const newContent = document.createTextNode(text);

            // add the text node to the newly created div
            newDiv.appendChild(newContent);

            // add the newly created element and its content into the DOM
            const currentDiv = document.getElementById(divID);
            currentDiv.appendChild(newDiv)
        }


        if (!panelToActivate.classList.contains("panel")) { return; }; //return if main panel not clicked
        panelToActivate.classList.add("open");//open panel
        panelToActivate.querySelector(".closePanel").classList.remove("hidden");//add "x" to panel

        //hide all panels except selected + panel1
        for (let index = 1; index < panels.length; index++) {
            const element = panelToActivate.parentElement.querySelectorAll(".accordion_panel")[index];
            const anotherElement = headings[index];
            element.classList.add("visibility");
            element.classList.remove("plusGap");
            anotherElement.classList.remove("visible");
        }
        panelToActivate.classList.remove("visibility");//display:block to selected panel
        panelToActivate.classList.add("plusGap");//add gap to selected panel
        panelToActivate.firstElementChild.classList.add("visible");
    }

}




function closeAccordion(closeButton) {
    const allButtons = closeButton.parentElement.parentElement.parentElement.querySelectorAll(".closePanel");
    const panels = closeButton.parentElement.parentElement.parentElement.querySelectorAll(".accordion_panel");
    const headings = closeButton.parentElement.parentElement.parentElement.querySelectorAll(".panel_heading");
    const clickedPanel = closeButton.parentElement.parentElement.querySelector(".accordion_panel");
    const prepanels = closeButton.parentElement.parentElement.parentElement.parentElement.querySelectorAll(".prepanel");

    if (closeButton.parentElement.parentElement.id == "panel5" || closeButton.id == "firstX") {
        document.getElementById("panel5").classList.remove("expand");
        const element = document.getElementById("lyrics");
        if (element) {
            element.remove();
        } // Removes the div with the 'lyrics' id
    };
    if (closeButton.parentElement.parentElement.id == "panel3") {
        document.querySelector(".wrapper").classList.toggle("restrictHeight");
    }
    if (closeButton.id == "firstX") {
        wrapper.querySelectorAll("button.up, button.down").forEach(btn => {
            btn.classList.remove("hidden");

        })
        closeButton.parentElement.parentElement.parentElement.parentElement.lastElementChild.classList.remove("hidden");

        for (let index = 0; index < panels.length; index++) {
            const element = closeButton.parentElement.parentElement.parentElement.querySelectorAll(".accordion_panel")[index];
            const element2 = panels[index];
            const otherElement = headings[index];
            element.classList.remove("accordion_open");
            element.classList.remove("open");
            element2.classList.remove("plusGap"); //remove margin-top to panels once open
            otherElement.classList.remove("visible");
            element.classList.remove("visibility");
            allButtons[index].classList.add("hidden");
        }
        for (let index = 0; index < prepanels.length; index++) {
            const element = prepanels[index];
            element.classList.add("transition");
            element.classList.remove("backgroundpanels");

        }

    }
    else {

        // clickedPanel.classList.add("hidden");
        closeButton.parentElement.parentElement.classList.remove("open");
        closeButton.classList.add("hidden");


        for (let index = 0; index < panels.length; index++) {
            const element = closeButton.parentElement.parentElement.parentElement.querySelectorAll(".accordion_panel")[index];
            element.classList.remove("visibility");
            element.classList.add("plusGap");
            element.firstElementChild.classList.add("visible");
        }

    }
}

//manipulate strings//
function capitalizer(sentence, operator) {
    return operator(sentence);
}

function capitalize(sentence) { //capitalize 1st letter
    return sentence[0].toUpperCase() + sentence.substring(1);
}
function firstWord(sentence) {
    return sentence[0].toUpperCase() + sentence.substring(1);

}
function allWords(sentence) {
    let words = sentence.split(" ");
    for (let index = 0; index < words.length; index++) {
        words[index] = words[index][0].toUpperCase() + words[index].substring(1);
    }
    return words.join(" ");
}
function allLowerCase(sentence) {
    return sentence.toLowerCase();
}
function removeSpaces(sentence) {
    let words = sentence.split(" ");
    words = words.join("");
    return words;
}


function scroll(e) {

    const allPanels = e.target.closest('button').parentElement.parentElement.querySelectorAll(".accordion_panel");

    //add transition time for scroll function
    for (let index = 0; index < allPanels.length; index++) {
        const element = allPanels[index];
        element.classList.remove("transition")
    }
    // e.target.parentElement.parentElement.querySelectorAll(".accordion_open")[3].classList.add("transition"); //add blur filter to panels either side of panel1


    if (e.target.closest('button').classList == "up") {
        for (let index = 0; index < allPanels.length; index++) {
            const element = allPanels[index];
            element.classList.toggle("transformDown");

        }
        setTimeout(() => {
            for (let index = 0; index < allPanels.length; index++) {
                const element = allPanels[index];

                element.classList.toggle("transformDown");
                // element.classList.remove("transition");
            }
        }, scrollSpeed);

    }
    else {
        for (let index = 0; index < allPanels.length; index++) {
            const element = allPanels[index];
            element.classList.toggle("transformUp");
            // element.classList.remove("transition");
        }
        setTimeout(() => {
            for (let index = 0; index < allPanels.length; index++) {
                const element = allPanels[index];
                element.classList.toggle("transformUp");

            }
        }, scrollSpeed);
    }
}

//editing

// document.querySelector(".liturgyPlan").classList.add("hidden");
// togglePanels();
// hymnSelect();
function hymnSearch() {
    var input, filter, ul, li, a, i, txtValue;
    input = document.getElementById("search");
    filter = input.value.toUpperCase();

    const searchedHymns = originalHymns.filter((hymn) => hymn.title.toUpperCase().includes(filter))
    // console.log(searchedHymns);
    allHymns = searchedHymns;
    hymnSelect();

}

function addArticle() {
    const newArticle = document.createElement("article");
    newArticle.innerHTML =
        `<h2 class="dateAndOccasion">19/20 September - 25th Sunday of Ordinary Time</h2>
            <div class="container massHymns">
                <div class="container hymnDetails">
                    <h3 class="hymnPosition">Entrance</h3>
                    <h4 class="hymnNumber">807</h4>
                    <h5 class="hymnTitle">Praise my soul, the King of Heaven</h5>
                </div>
                <div class="container hymnDetails">
                    <h3 class="hymnPosition">Entrance</h3>
                    <h4 class="hymnNumber">807</h4>
                    <h5 class="hymnTitle">Praise my soul, the King of Heaven</h5>
                </div>
                <div class="container hymnDetails">
                    <h3 class="hymnPosition">Entrance</h3>
                    <h4 class="hymnNumber">807</h4>
                    <h5 class="hymnTitle">Praise my soul, the King of Heaven</h5>
                </div>
                <div class="container hymnDetails">
                    <h3 class="hymnPosition">Entrance</h3>
                    <h4 class="hymnNumber">807</h4>
                    <h5 class="hymnTitle">Praise my soul, the King of Heaven</h5>
                </div>
            </div>`
    document.querySelector(".wrapper.liturgyPlan").append(newArticle);
}
// editing("fullLiturgyPlan")
function editing(SectionToEdit) {
    switch (SectionToEdit) {
        case "fullLiturgyPlan":

            liturgyPlan.querySelector(".container").classList.add("hidden");


            if (document.querySelector("details.extra") !== null) {
                document.querySelector("details.extra").remove();
            }
            if (document.getElementById("nextPsalm") !== null) {
                document.getElementById("nextPsalm").remove();
            }
            if (document.getElementById("alleluia") !== null) {
                document.getElementById("alleluia").remove();
            }
            document.querySelector(".nextHymns").classList.add("hidden");

            // liturgyPlan.querySelector("hr").remove();
            // liturgyPlan.querySelector("h3.allHymns").remove();

            if (document.querySelector("div.liturgyMonths") == null) { generateLiturgyButtons(); }


            break;

        default:
            break;
    }

}
//for editing perposes (delete after)
// editingLiturgies();
function editingLiturgies() {
    // x.date.getMonth() == 0 && 
    const liturgies = allLiturgies.filter(x => x.date.getMonth() == 3 && x.date.getFullYear() == 2026 && x.date.getDate() == 2);
    // console.log(liturgies.length);
    // take each liturgy from array and add to the fullLiturgyPlans array, individually
    liturgies.forEach(liturgy => {
        fullLiturgyPlans.push(liturgy);
    })
}

// generateFullHymnArticles(); /*editing*/
function generateFullHymnArticles() {
    if (document.getElementById("listOfLiturgies")) {
        document.getElementById("listOfLiturgies").remove();
    }
    const listOfLiturgies = document.createElement("ul");
    listOfLiturgies.id = "listOfLiturgies";
    generateLi();
    function generateLi() {

        // console.log(Object.entries(fullLiturgyPlans[0].hymn));
        // const hymnSectionNames = ["Entrance", "Offertory", "Communion", "Recessional"]
        for (let index = 0; index < fullLiturgyPlans.length; index++) {
            const liturgy = fullLiturgyPlans[index];
            const liElement = document.createElement("li");
            const dayNumber = liturgy["date"].getDate();
            const monthNumber = liturgy["date"].getMonth()
            liElement.classList.add("liturgy");
            // console.log(liturgy["hymn"]);

            liElement.innerHTML = `
            <h2 class= "liturgyTitle">${ordinal(dayNumber)} ${monthNames[monthNumber]} - ${liturgy["occasion"]}</h2>`
            listOfLiturgies.appendChild(liElement);
            // <h3>hi</h3><h4>hi</h4><h4>hi</h4>;
            // console.log(Object.keys(liturgy["hymn"]).length);

            // console.log(Object.entries(liturgy["hymn"]));
            Object.entries(liturgy["hymn"]).forEach(hymn => {
                // console.log(Object.entries(liturgy["hymn"]));

                // const hymn = hymn;
                // console.log(hymn[1]);
                const hymns = document.createElement("h3")
                hymns.textContent = hymn[0]
                liElement.append(hymns);


                const hymnNumber = document.createElement("h4");
                hymnNumber.classList.add("hymnNumber");
                if (hymn[1]) {
                    // console.log(hymn[1]);

                    hymnNumber.textContent = hymn[1]["hymnNumber"];
                }
                else { hymnNumber.textContent = "unloaded" }
                liElement.append(hymnNumber);

                const hymnTitle = document.createElement("h4");
                hymnTitle.classList.add("hymnTitle")
                if (hymn[1]) {
                    hymnTitle.textContent = hymn[1]["title"];
                }
                else { hymnTitle.textContent = "unloaded" }
                liElement.append(hymnTitle);
            })

        }
    }
    document.querySelector("div.container2").append(listOfLiturgies);

}

function createElement(type, id, classes) {
    const element = document.createElement(type);
    element.classList = classes;
    element.id = id;
    return element;
}