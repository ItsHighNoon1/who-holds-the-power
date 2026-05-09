const MAX_METER = 5;
const MAX_STRIKES = 3;
const MAX_TWITTERS = 15;
const CORPO_RATE = 6;
const GAME_LENGTH = 48;

let gameState = 0;
// 0 = menu
// 1 = intro dialogue
// 2 = in game
// 3 = interrupt dialogue
// 4 = loss dialogue
// 5 = credits
let buttonsEnabled = true;
let currentPolicy = null;
let capital = 3;
let stability = 3;
let security = 3;
let crime = 3;
let month = -1;
let strikes = 0;
let hasSeenCorpoTutorial = false;
let hasSeenCorpoTutorial2 = false;
let hasSeenIntro = false;
let hasSeenWin = false;

let audioAccept = new Audio("apply.ogg");
let audioReject = new Audio("reject.ogg");
let audioFadeOut = new Audio("electric.ogg");
let audioClick = new Audio("click.ogg");
let audioTalk = new Audio("talk.ogg");
let audioInterrupt = new Audio("interrupt.ogg");
let audioWhoosh = new Audio("whoosh.ogg");
let audioStrike = new Audio("strike.ogg");
let music = new Audio("music.mp3");

let policyNameList = [
    "Expanded Labor Regulations Bill", 
    "C.Y.B.E.R. Act",
    "Netizen Protection Act",
    "Inner-City Pollution Resolution ",
    "New Age Civil Rights Reform",
    "Biometric Privacy Bill",
    "Cybernetic Compliance Act",
    "Smart Credit Spending Bill",
    "Compliance for All Act",
    "Emergency Provisions Bill",
    "Outer-City Investment Plan",
    "Displaced Peoples Act",
    "N.E.O.N Crisis Spending Bill",
    "Robotic Workers Act",
    "Equal Access Initiative",
    "Network Integrity Act",
    "Quantum Infrastructure Bill",
    "Synthetic Materials Mandate",
    "Digital Disinformation Act",
    "Cybersecurity Surveillance Act",
    "N.A.N.O Bill",
    "Microchip Oversight Act",
    "Neural Interface Regulations Act",
    "Surveillance Directive Mandate",
    "H.O.L.O Standards Initiative",
    "Artificial Intelligence Reform",
    "Virtual Regulation Act",
    "Biological Rights Act",
    "Digital Identity Bill",
    "Technological Sustainability Act",
    "Neural Network Integration Act",
    "S.M.A.R.T Reforms Act"
];
let corpoPolicyNameList = [
    "Industrial Subsidization Bill",
    "Corporate Autonomy Act",
    "Enterprise Development Initiative",
    "Corporate Unification Policy",
    "Corporate Revitalization Bill",
    "Greater Economic Interests Act",
    "Corporate Charity Act",
    "Economic Relief Act",
    "Economic Expansion Bill",
    "Business Innovation Reform",
    "Corporate Protection Policy"
];

let twitterUsernames = [
    "Brandork",
    "ItsHighNoon",
    "TileGamer4Ever",
    "ColdDragonYoung",
    "JBCentral",
    "kilroyhere",
    "AThinkingReed",
    "MikeCalifornia2241",
    "Greggorio",
    "SammyPaulie",
    "Victortron",
    "MisterColdFeet",
    "MR.Bain",
    "lil_inkspot",
    "RockyRaccoon",
    "MissVelour",
    "smilingjack",
    "FATLARRY",
    "Officer-Chunk",
    "T-Cain",
    "jsawyer75",
    "AlbertV13",
    "theScaletta",
    "MistyCloud",
    "jazz",
    "TheServerSheep",
    "DefenderOfTheGalaxy",
    "automated_DREADNOUGHT",
    "the.contingency",
    "Dennis",
    "DrFraction",
    "111111111",
    "The5thPebble",
    "12oatmeal",
    "sm4xgamer",
    "map_painter",
    "Videogamedunkey",
    "Mewk",
    "Donkers",
    "theTerrorBilly",
    "JohnnySH",
    "hoddtoward",
    "imdaJ0kerbb",
    "EmilyIsAway",
    "DrFreeman98",
    "Basil.Photos",
    "meSadproductions",
    "ChainsawWrapping",
    "theGlaDOS",
    "calbright",
    "CAPTAINwitterel",
    "AnthonyMountain",
    "gabe_machinekiller",
    "left4kiddyland"
];

let twitterPosts = {
    capital: [
        // capital 1
        [
            "selling the phone im using to type this... starting at 5 credits",
            "BUY THE DIP!!!!11!!11",
            "Ever had sleep for dinner? #3daystreak",
            "Our credits are worthless lol",
            "no job. no pay. no life.",
            "bank froze my account because they \"ran out of money\". bro what did you do with it"
        ],
        // capital 2
        [
            "I saw a lot of beggars on my way home today. But I can't afford to help...",
            "Prices go up yet my hours go down? Make it make sense.",
            "remember when our grandparents complained about gas prices? those were the days",
            "just found out my parents havent saved for retirement. i hope they can hold on to their jobs.",
            "Ugh, my car broke down and I don't have the credits to get it fixed. At least I can still put food on the table."
        ],
        // capital 3
        [
            "Another day, another dollar. It is what it is.",
            "Starting a new job today! Feeling excited! ",
            "Just got promoted! #promotion",
            "People complain about there being no jobs but I passed five #hiring signs today. Curious.",
            "I had enough spare money, so I bought this really old game called Dark Souls. Has anyone heard of it?"
        ],
        // capital 4
        [
            "Under this new administration, I really feel wealthier.",
            "Any other ECORP shareholders thinking of selling? When is the peak?",
            "Just started my own business! #beyourownboss",
            "Business is booming!",
            "Hope you have a #bullmarket day!"
        ],
        // capital 5
        [
            "Just bought a new hovercar. Bought some for my friends too!",
            "I put it all on red and lost... guess I'll just come back tomorrow!",
            "Anyone else worried about possible inflation? No? Just me?",
            "Praise ECORP! Praise ECORP!",
            "So many credits and so little time!"
        ]
    ],
    stability: [
        // stability 1
        [
            "Feels like everything is going belly up... who knows? Green sky tomorrow?",
            "The hobo on the corner is making more and more sense each day...",
            "Wow, someone could probably make a killing on plasma rifles with how things are right now.",
            "Time to move cities! Maybe even another country at this rate!",
            "There's revolution in the air... #pickaside"
        ],
        // stability 2
        [
            "I'm all in on change!",
            "ECORP University Students are planning a walkout tomorrow #protest",
            "WORKERS! UNITE!",
            "turned on my tap and brown came out",
            "Not a big fan of the government",
            "Nothing I do matters..."
        ],
        // stability 3
        [
            "lifes been a little tough. but you know what? it be that way sometimes",
            "Im #happy with my life",
            "*twiddles thumbs*",
            "Things are good, but they can be better.",
            "yeAH the SUN CAME UP today and i wENT to WORK and then WENT HOME!!! #cool"
        ],
        // stability 4
        [
            "We're all gonna live forever!",
            "Looking to get more involved in the city. Where should I start?",
            "My friend is opening a soup kitchen next month! #foodforall",
            "You know, I bet the director has a screen that says \"the city is at 4/5 stability\" or something weird like that.",
            "This generation has gone soft."
        ],
        // stability 5
        [
            "Nothing ever happens...",
            "Life is a breeze! Feels like I never have to make any decisions.",
            "This new AI assistant is really something! It tells me what to do, where to go, how to dress...",
            "Does anyone know if the news is still around?",
            "me when im in a being content competition and... wait i lost the plot",
            "What if we're not even real? #showerthoughts"
        ]
    ],
    security: [
        // security 1
        [
            "Our enemies are closing in... someone do something!",
            "Computer networks have been completely compromised across the city! ",
            "another #TerroristAttack on the outskirts! are they getting closer???",
            "see more at this link: easyidentitygrabber.com",
            "Though my body may be destroyed, my soul shall last eternal. Death is not the end, but a transition. #LORD"
        ],
        // security 2
        [
            "Less police patrols than usual!",
            "just saw a #weirdo setting up cameras on my street",
            "hey whats wrong with my phoI'm sorry, but I cannot do that at this time.",
            "psst, guys, i hacked the directors left monitor. hi director!",
            "I think my friend got hacked :/"
        ],
        // security 3
        [
            "Things could be better, but at least we are safe. Right?",
            "HEY DID YOU GUYS KNOW THE GOVERNMENT SENDS PEOPLE TO BLACKSITES?",
            "Police are stepping up their game from the looks of things",
            "I think there's way we can fix network infrastructure for the better",
            "Yeah, our military protects us, but we should build it up so we can go on the offense."
        ],
        // security 4
        [
            "Our enemies are on the backfoot... press the advantage! #supremacy",
            "I'm glad our city is taking netsec seriously!",
            "yeah... im a #wizard and my spell is summon firewall",
            "They're really cracking down on what you can say online.",
            "I'm a proud #netizen",
            "Heard the Director has a private security group protecting them? #coward"
        ],
        // security 5
        [
            "WTF?! I can't message my friend who lives in the next town!",
            "Ugh... accidentally locked myself out of my computer again.",
            "We need to defund the police! Why do they even need tanks???",
            "[REMOVED]",
            "Oceania is at war with Eastasia. Oceania has always been at war with Eastasia.",
            "YEAH! CRUSH THEM! OUR ENEMIES ARE NOTHING COMPARED TO US!"
        ]
    ],
    crime: [
        // crime 1
        [
            "Feels like you can't take a step without running into a cop these days.",
            "I used to sell spice but the fuzz busted my operation. Anyone looking for a slinger?",
            "Walking home at night has never felt so liberating!",
            "wow... no criminals... its a miracle, is grass going to start growing? #oldworld",
            "Can we cut police funding? The people need a tax break!"
        ],
        // crime 2
        [
            "My street is a lot quieter than normal. Great job #precinct722!",
            "huh. i cant remember the last time i heard a gunshot",
            "Fun fact: crime has actually been decreasing, not increasing. #truth",
            "just tried to bribe a cop and SHE DIDNT TAKE IT! like i get it but im trying to get things done!",
            "Watched the police raid a nearby apartment block. They mean business I guess."
        ],
        // crime 3
        [
            "Shoutout to the local police, always dedicated to keeping things safe!",
            "Thoughts on rehabilitation programs for criminals?",
            "DRUG USE IS NOT A CRIME!",
            "just because something is not a crime doesnt mean theres not a problem",
            "Will things ever get better?"
        ],
        // crime 4
        [
            "Anyone else hearing gun shots as of recent?",
            "My friend got mugged while walking home the other day. Wild stuff.",
            "Had to order a robo-taxi because some idiot stole my car!",
            "Why aren't the police doing anything?",
            "Saw a dude get stabbed on the subway... again...",
            "Anyone know how to rob a bank? Asking for a friend.",
            "So what happened to being \"hard on crime\"...?"
        ],
        // crime 5
        [
            "The city is an absolute war zone!",
            "Gangs have been going at it for weeks now. #UrbanWarfare",
            "Did y'all see that apartment complex go up in flames?",
            "The #carbomb epidemic got me staying inside...",
            "Need a gun? I know a guy. Send DMs my way.",
            "WE RUN THESE STREETS #ANARCHYFTW"
        ]
    ]
};

window.onload = function() {
    document.querySelector("#start-game").onclick = startIntroDialogue;
    document.querySelector("#credits-button").onclick = goToCredits;
    document.querySelector("#credits-back").onclick = goToMenu;
    document.querySelector("#accept").onclick = policyAccept;
    document.querySelector("#reject").onclick = policyReject;
    setTimeout(getNewPolicy, 2000);
    setInterval(socialMediaPost, 5000);
    audioWhoosh.volume = 0.2;
    audioFadeOut.volume = 0.3;
    audioReject.volume = 0.7;
    music.volume = 0.5;
    music.loop = true;
}

function socialMediaPost() {
    if (gameState != 2) {
        return;
    }

    audioWhoosh.play();
    let tweet = document.createElement("div");
    let tweetAuthor = document.createElement("p");
    let tweetText = document.createElement("p");
    tweet.classList = "tweet";
    tweetAuthor.classList = "tweet-author";
    tweetText.classList = "tweet-text";
    tweet.appendChild(tweetAuthor);
    tweet.appendChild(tweetText);

    tweetAuthor.innerHTML = twitterUsernames[getRand(twitterUsernames.length)];
    let meter = getRand(4);
    let postList = null;
    if (meter == 0) {
        postList = twitterPosts.capital[capital - 1]
    } else if (meter == 1) {
        postList = twitterPosts.stability[stability - 1]
    } else if (meter == 2) {
        postList = twitterPosts.security[security - 1]
    } else {
        postList = twitterPosts.crime[crime - 1]
    }
    tweetText.innerHTML = postList[getRand(postList.length)];

    let twitterContainer = document.querySelector("#twitter");
    twitterContainer.appendChild(tweet);
    if (twitterContainer.childElementCount > MAX_TWITTERS) {
        twitterContainer.removeChild(twitterContainer.firstChild);
    }
}

function startIntroDialogue() {
    audioInterrupt.play();

    if (gameState != 0) {
        return;
    }
    if (hasSeenIntro) {
        startGame();
        return;
    }
    hasSeenIntro = true;
    gameState = 1;
    document.querySelector("#menu").classList = "inactive-screen";
    document.querySelector("#dialogue").classList = "";
    document.querySelector("#game").classList = "inactive-screen";
    printDialogue([
        "",
        "Congratulations on your appointment, DIRECTOR.",
        "We at ECORP are very pleased to see you in power.",
        "We hope to see the status quo maintained... and our interests advanced."
    ]);
}

function printDialogue(dialogue, reset=true) {
    if (reset) {
        document.querySelector("#dialogue-text").innerHTML = "";
    }
    let firstChar = dialogue[0].charAt(0);
    dialogue[0] = dialogue[0].substring(1);
    document.querySelector("#dialogue-text").innerHTML += firstChar;
    if (dialogue[0].length > 0) {
        audioTalk.currentTime = 0;
        audioTalk.play();
        setTimeout(printDialogue, 50, dialogue, false);
    } else if (dialogue.length > 1) {
        dialogue.splice(0, 1);
        setTimeout(printDialogue, 3000, dialogue);
    } else {
        if (gameState == 1) {
            setTimeout(startGame, 3000);
        } else if (gameState == 3) {
            setTimeout(resumeGame, 3000);
        } else {
            setTimeout(goToMenu, 3000);
        }
    }
}

function goToMenu() {
    if (music.paused) {
        music.currentTime = 0;
        music.play();
    }
    audioClick.currentTime = 0;
    audioClick.play();
    document.querySelector("#menu").classList = "";
    document.querySelector("#dialogue").classList = "inactive-screen";
    document.querySelector("#game").classList = "inactive-screen";
    document.querySelector("#credits").classList = "inactive-screen";
    gameState = 0;
}

function goToCredits() {
    audioClick.currentTime = 0;
    audioClick.play();
    document.querySelector("#menu").classList = "inactive-screen";
    document.querySelector("#dialogue").classList = "inactive-screen";
    document.querySelector("#game").classList = "inactive-screen";
    document.querySelector("#credits").classList = "";
    gameState = 0;
}

function startGame() {
    document.querySelector("#twitter").innerHTML = "";
    if (music.paused) {
        music.currentTime = 0;
        music.play();
    }
    // ensure everything is in default state
    if (gameState == 2) {
        return;
    }
    gameState = 2;
    document.querySelector("#menu").classList = "inactive-screen";
    document.querySelector("#dialogue").classList = "inactive-screen";
    document.querySelector("#game").classList = "";
    document.querySelector("#credits").classList = "inactive-screen";
    capital = 3;
    stability = 3;
    security = 3;
    crime = 3;
    month = -1;
    strikes = 0;
    document.querySelector("#capital-meter").innerHTML = "||||||||||||||||||||||||";
    document.querySelector("#stability-meter").innerHTML = "||||||||||||||||||||||||";
    document.querySelector("#security-meter").innerHTML = "||||||||||||||||||||||||";
    document.querySelector("#crime-meter").innerHTML = "||||||||||||||||||||||||";
    document.querySelector("#capital-meter").classList = "meter-safe"
    document.querySelector("#stability-meter").classList = "meter-safe"
    document.querySelector("#security-meter").classList = "meter-safe"
    document.querySelector("#crime-meter").classList = "meter-safe"
    document.querySelector("#strikes").innerHTML = ""
    getNewPolicy();
}

function resumeGame() {
    document.querySelector("#menu").classList = "inactive-screen";
    document.querySelector("#dialogue").classList = "inactive-screen";
    document.querySelector("#game").classList = "";
    gameState = 2;
}

function getRand(max) {
    return Math.floor(Math.random() * max);
}

function policyAccept() {
    if (!buttonsEnabled) {
        return;
    }
    audioAccept.play();
    buttonsEnabled = false;
    document.querySelector("#policy").classList = "holo accepted";
    setTimeout(applyPolicy, 500);
    setTimeout(removeOldPolicy, 1000);
}

function policyReject() {
    if (!buttonsEnabled) {
        return;
    }
    audioReject.play();
    buttonsEnabled = false;
    document.querySelector("#policy").classList = "holo rejected";
    if (currentPolicy.isCorpo) {
        setTimeout(applyStrike, 500);
        setTimeout(removeOldPolicy, 1000);
    } else {
        setTimeout(removeOldPolicy, 500);
        setTimeout(getNewPolicy, 1000);
    }
}

function removeOldPolicy() {
    audioFadeOut.play();
    document.querySelector("#policy").classList += " flicker-out"
}

function adjustMeter(meter, desired) {
    if (meter.innerHTML.length > desired.length) {
        meter.innerHTML = meter.innerHTML.substring(0, meter.innerHTML.length - 1);
    }
    if (desired.length > meter.innerHTML.length) {
        meter.innerHTML += "|";
    }
    if (meter.innerHTML != desired) {
        setTimeout(adjustMeter, 50, meter, desired);
    }
}

function applyPolicy() {
    // apply policy internally
    capital += currentPolicy.capital;
    stability += currentPolicy.stability;
    security += currentPolicy.security;
    crime += currentPolicy.crime;
    
    // update ui
    if (currentPolicy.capital != 0) {
        let capitalMeter = "";
        for (let i = 0; i < capital && i < MAX_METER; i++) {
            capitalMeter += "||||||||";
        }
        adjustMeter(document.querySelector("#capital-meter"), capitalMeter);
        if (capital <= 1 || capital >= MAX_METER) {
            document.querySelector("#capital-meter").classList = "meter-danger"
        } else if (capital == 3) {
            document.querySelector("#capital-meter").classList = "meter-safe"
        } else {
            document.querySelector("#capital-meter").classList = "meter-other"
        }
    }
    if (currentPolicy.stability != 0) {
        let stabilityMeter = "";
        for (let i = 0; i < stability && i < MAX_METER; i++) {
            stabilityMeter += "||||||||";
        }
        adjustMeter(document.querySelector("#stability-meter"), stabilityMeter);
        if (stability <= 1 || stability >= MAX_METER) {
            document.querySelector("#stability-meter").classList = "meter-danger"
        } else if (stability == 3) {
            document.querySelector("#stability-meter").classList = "meter-safe"
        } else {
            document.querySelector("#stability-meter").classList = "meter-other"
        }
    }
    if (currentPolicy.security != 0) {
        let securityMeter = "";
        for (let i = 0; i < security && i < MAX_METER; i++) {
            securityMeter += "||||||||";
        }
        adjustMeter(document.querySelector("#security-meter"), securityMeter);
        if (security <= 1 || security >= MAX_METER) {
            document.querySelector("#security-meter").classList = "meter-danger"
        } else if (security == 3) {
            document.querySelector("#security-meter").classList = "meter-safe"
        } else {
            document.querySelector("#security-meter").classList = "meter-other"
        }
    }
    if (currentPolicy.crime != 0) {
        let crimeMeter = "";
        for (let i = 0; i < crime && i < MAX_METER; i++) {
            crimeMeter += "||||||||";
        }
        adjustMeter(document.querySelector("#crime-meter"), crimeMeter);
        if (crime <= 1 || crime >= MAX_METER) {
            document.querySelector("#crime-meter").classList = "meter-danger"
        } else if (crime == 3) {
            document.querySelector("#crime-meter").classList = "meter-safe"
        } else {
            document.querySelector("#crime-meter").classList = "meter-other"
        }
    }
    
    // possibly lose
    if (capital <= 0 || capital > MAX_METER ||
        stability <= 0 || stability > MAX_METER ||
        security <= 0 || security > MAX_METER ||
        crime <= 0 || crime > MAX_METER) {
        lose();
        return;
    }

    setTimeout(getNewPolicy, 1000);
}

function applyStrike() {
    audioStrike.play();
    strikes++;
    let strikeDisp = "";
    for (let i = 0; i < strikes; i++) {
        strikeDisp += "X";
    }
    document.querySelector("#strikes").innerHTML = strikeDisp;
    document.querySelector("#strikes").classList = "strike-anim";
    if (strikes >= MAX_STRIKES) {
        setTimeout(lose, 1500);
        return;
    }

    if (!hasSeenCorpoTutorial2 && month != GAME_LENGTH - 1) {
        hasSeenCorpoTutorial2 = true;
        setTimeout(printCorpoTutorial2, 1500);
    }
    setTimeout(getNewPolicy, 1500);
}

function getNewPolicy() {
    // reset strike anim
    document.querySelector("#strikes").classList = "";
    
    // advance time
    if (month == GAME_LENGTH - 1 && !hasSeenWin) {
        hasSeenWin = true;
        setTimeout(victoryDialogue, 500);
        return;
    }
    month++;
    document.querySelector("#date").innerHTML = "Month " + (month % 12 + 1) + ", Year " + (Math.floor(month / 12) + 1);

    // generate the new policy
    currentPolicy = {};
    currentPolicy.capital = 0;
    currentPolicy.stability = 0;
    currentPolicy.security = 0;
    currentPolicy.crime = 0;
    currentPolicy.isCorpo = month % CORPO_RATE == CORPO_RATE - 1;
    let numAreas = getRand(3) + 1;
    for (let i = 0; i < numAreas; i++) {
        let area = getRand(4);
        let mag = getRand(4) - 2;
        if (mag >= 0) {
            mag++;
        }
        if (area == 0) {
            if (currentPolicy.capital == 0) {
                currentPolicy.capital += mag;
            }
        } else if (area == 1) {
            if (currentPolicy.stability == 0) {
                currentPolicy.stability += mag;
            }
        } else if (area == 2) {
            if (currentPolicy.security == 0) {
                currentPolicy.security += mag;
            }
        } else {
            if (currentPolicy.crime == 0) {
                currentPolicy.crime += mag;
            }
        }
    }

    // update the display
    if (currentPolicy.isCorpo) {
        let nameIdx = getRand(corpoPolicyNameList.length);
        document.querySelector("#policy-name").innerHTML = corpoPolicyNameList[nameIdx];
    } else {
        let nameIdx = getRand(policyNameList.length);
        document.querySelector("#policy-name").innerHTML = policyNameList[nameIdx];
    }
    document.querySelector("#policy-desc").innerHTML = "";
    if (currentPolicy.capital != 0) {
        if (currentPolicy.capital > 0) {
            document.querySelector("#policy-desc").innerHTML += "<p>+" + currentPolicy.capital + " capital</p>";
        } else {
            document.querySelector("#policy-desc").innerHTML += "<p>" + currentPolicy.capital + " capital</p>";
        }
    }
    if (currentPolicy.stability != 0) {
        if (currentPolicy.stability > 0) {
            document.querySelector("#policy-desc").innerHTML += "<p>+" + currentPolicy.stability + " stability</p>";
        } else {
            document.querySelector("#policy-desc").innerHTML += "<p>" + currentPolicy.stability + " stability</p>";
        }
    }
    if (currentPolicy.security != 0) {
        if (currentPolicy.security > 0) {
            document.querySelector("#policy-desc").innerHTML += "<p>+" + currentPolicy.security + " security</p>";
        } else {
            document.querySelector("#policy-desc").innerHTML += "<p>" + currentPolicy.security + " security</p>";
        }
    }
    if (currentPolicy.crime != 0) {
        if (currentPolicy.crime > 0) {
            document.querySelector("#policy-desc").innerHTML += "<p>+" + currentPolicy.crime + " crime</p>";
        } else {
            document.querySelector("#policy-desc").innerHTML += "<p>" + currentPolicy.crime + " crime</p>";
        }
    }

    // the first time we get a corpo policy, trigger an interlude
    if (currentPolicy.isCorpo && !hasSeenCorpoTutorial) {
        hasSeenCorpoTutorial = true;
        setTimeout(printCorpoTutorial, 1500);
    } else {
        buttonsEnabled = true;
    }
    
    // random polish crap
    if (currentPolicy.isCorpo) {
        document.querySelector("#policy").classList = "holo corpo new-policy"
    } else {
        document.querySelector("#policy").classList = "holo new-policy"
    }
}

function printCorpoTutorial() {
    document.querySelector("#menu").classList = "inactive-screen";
    document.querySelector("#dialogue").classList = "";
    document.querySelector("#game").classList = "inactive-screen";
    gameState = 3;
    printDialogue([
        "DIRECTOR, this policy is of special interest to us at ECORP.",
        "We ask that you approve this policy."
    ]);
    document.querySelector("#policy").classList = "holo corpo"
    buttonsEnabled = true;
}

function printCorpoTutorial2() {
    document.querySelector("#menu").classList = "inactive-screen";
    document.querySelector("#dialogue").classList = "";
    document.querySelector("#game").classList = "inactive-screen";
    gameState = 3;
    printDialogue([
        "DIRECTOR, ECORP is very displeased that you rejected our policy.",
        "There will be consequences if you continue to ignore our interests."
    ]);
    document.querySelector("#policy").classList = "holo corpo"
}

function victoryDialogue() {
    getNewPolicy();
    document.querySelector("#menu").classList = "inactive-screen";
    document.querySelector("#dialogue").classList = "";
    document.querySelector("#game").classList = "inactive-screen";
    gameState = 3;
    printDialogue([
        "DIRECTOR, congratulations on making it through your first term.",
        "ECORP is very pleased with our partnership.",
        "We have taken the necessary preparations to secure an additional term."
    ]);
}

function lose() {
    music.pause();
    audioInterrupt.play();
    document.querySelector("#menu").classList = "inactive-screen";
    document.querySelector("#dialogue").classList = "";
    document.querySelector("#game").classList = "inactive-screen";
    gameState = 4;
    
    dialogueList = [""];
    if (strikes >= MAX_STRIKES) {
        dialogueList.push("ECORP has decided that you are no longer a good fit for DIRECTOR.");
        dialogueList.push("Since you won't cooperate, we have no choice but to remove you by force.");
        dialogueList.push("Goodbye.");
        printDialogue(dialogueList);
        return;
    }
    if (capital <= 0) {
        dialogueList.push("The city has entered into an economic depression and the people demand change.");
    }
    if (capital > MAX_METER) {
        dialogueList.push("The value of the credit has over-inflated, rendering money absolutely worthless.");
    }
    if (stability <= 0) {
        dialogueList.push("Violent revolutionaries descend upon your administrative office.");
    }
    if (stability > MAX_METER) {
        dialogueList.push("The city is at peace, rendering your position irrelevant.");
    }
    if (security <= 0) {
        dialogueList.push("The city's infrastructure has been sorely neglected.");
    }
    if (security > MAX_METER) {
        dialogueList.push("The city has transformed into a corrupt surveillance state.");
    }
    if (crime <= 0) {
        dialogueList.push("Crime within the city has been fully eliminated.");
    }
    if (crime > MAX_METER) {
        dialogueList.push("Drug-fueled gangs have overrun the city.");
    }

    dialogueList.push("As a result, you have been removed from your position as DIRECTOR.");
    printDialogue(dialogueList);
}