

const questions = [
    {
        from: "security@paypal-support.com",
        subject: "URGENT: Your account will be closed in 24 hours",
        body: "We detected unsual activity. Verify your identity immediately or your account will be permanently suspended.",
        link: "http://paypal-support.com/verify",
        isPhishing: true,
        explanation: "Red flags: the domain uses the number '1' instead of the letter '1', the message creates urgent pressure, and it threatens account closure."
           
    },
    {
         from: "no-reply@github.com",
        subject: "A new sign-in to your account",
        body: "We noticed a sign-in from a new device. If this was you, no action is needed. If not, review your security settings from the GitHub website.",
        link: "https://github.com/settings/security",
        isPhishing: false,
        explanation: "This looks legitimate: the domain is correct, there is no pressure, and no action required if it was you. When in doubt, type the site address yourself instead of clicking."
    },
    {
         from: "hr-department@yourcompany-benefits.net",
        subject: "Updated salary and bonus statement attached",
        body: "Please log in with your work email and password to view your 2026 bonus details. Must be completed today.",
        link: "http://yourcompany-benefits.net/login",
        isPhishing: true,
        explanation: "Red flags: an outside domain pretending to be HR, a lure about money, a request for your work password, and a same-day deadline."
    },
    {
         from: "Dr. James Okoye <james.okoye.legal@gmail.com>",
        subject: "Inheritance claim: confidential",
        body: "A distant relative left you $4.5 million. To release the funds, send a small processing fee and your bank details.",
        link: "No link, reply to this email",
        isPhishing: true,
        explanation: "Red flags: an unexpected windfall, a free email address used for 'official' business, and a request for fees and bank details. This is an advance-fee scam."
    },
    {
         from: "orders@amazon.com",
        subject: "Your order has shipped",
        body: "Your package is on your way. You can track it from the Orders page in your account",
        link: "https://www.amazon.com/your-orders",
        isPhishing: false,
        explanation: "This looks legitimate: the sender domain matches, the link goes to the real site, and asks it for no passwords or payment. To be extra safe, go to the site directly and check your orders."
    },
    {
         from: "it-helpdesk@company.com",
        subject: "Passwords expire today: click to keep your access",
        body: "Your password expires in 2 hours. Click the link below to keep your current password.",
        link: "http://bit.ly/3xYzAbc",
        isPhishing: true,
        explanation: "Red flags: extreme urgency and shortened link that hides with the real destination. Real IT teams rarely force actions within hours. Verify by contacting IT through a known channel."
    },
    {
        from: "alerts@yourbank.com",
    subject: "Statement ready",
    body: "Your monthly statement is available. Log in to your banking app or website to view it. We will never ask for your PIN or password by email.",
    link: "No link included",
    isPhishing: false,
    explanation: "This looks legitimate: it contains no link, it directs you to the app or site you already use, and it states that banks will never ask for credentials by email."
    },
    {
         from: "Microsoft Team <support@micros0ft-team.com>",
    subject: "Your mailbox is full",
    body: "Dear User, your mailbox storage is 99% full. Click here to upgrade now or lose incoming messages.",
    link: "http://micros0ft-team.com/mailbox",
    isPhishing: true,
    explanation: "Red flags: the domain uses a zero in place of the letter 'o', the greeting is generic ('Dear User'), and the message threatens you with lost mail."
    },
    {
        
    from: "delivery@dhl-parcel-track.info",
    subject: "Missed delivery: pay KES 150 to reschedule",
    body: "We could not deliver your parcel. Pay a small fee using the link below to schedule redelivery.",
    link: "http://dhl-parcel-track.info/pay",
    isPhishing: true,
    explanation: "Red flags: the domain is not the carrier's offical one, the fee is small to lower your guard, it asks for payment details. Check parcels on the carrier's official site or app."
    },
    {
     from: "newsletter@yourfavoritestore.com",
    subject: "Weekend sale: 20% off",
    body: "Thanks for subscribing! Enjoy 20% off this weekend. You can unsubscribe at any time using the link at the bottom of this email.",
    link: "https://www.yourfavoritestore.com/sale",
    isPhishing: false,
    explanation: "This looks legitimate: it matches a subscritption you signed up for, the domain is consistent, and there is no pressure or request for personal data. Ordinary marketing email is not phishing."
    }
];


//--- Page elements ---
const quizSection = document.getElementById("quiz");
const finalSection = document.getElementById("final");
const progresE1 = document.getElementById("progress");
const fromE1 = document.getElementById("from");
const subjectE1 = document.getElementById("subject");
const bodyE1 = document.getElementById("body");
const linkE1 = document.getElementById("link");
const btnPhish = document.getElementById("btn-phish");
const btnLegit = document.getElementById("btn-legit");
const resultE1 = document.getElementById("result");
const verdictE1 = document.getElementById("verdict");
const explanationE1 = document.getElementById("explanation");
const nextBtn = document.getElementById("next");
const scoreE1 = document.getElementById("score");
const ratingE1 = document.getElementById("rating");
const restartBtn = document.getElementById("restart");


// ---- State ----
let current = 0;
let score = 0;

// ---- Functions ----
function showQuestion() {
    const q = questions[current];
    progresE1.textContent = "Message " + (current + 1) + " of " + questions.length;
    fromE1.textContent = q.from;
    subjectE1.textContent = q.subject;
    bodyE1.textContent = q.body;
    linkE1.textContent = q.link;

    resultE1.classList.add("hidden");
    resultE1.classList.remove("correct", "wrong");
    btnPhish.disabled = false;
    btnLegit.disabled = false;
}

function answer(userSaysPhishing) {
    const q = questions[current];
    const correct = userSaysPhishing === q.isPhishing;
    if (correct) score++;

    verdictE1.textContent = correct ? "Correct!" : "Not quite.";
    explanationE1.textContent =
        (q.isPhishing ? "This was phishing. " : "This was legitimate. ") + q.explanation;

    resultE1.classList.remove("hidden");
    resultE1.classList.add(correct ? "correct" : "wrong");
    btnPhish.disabled = true;
    btnLegit.disabled = true;
    nextBtn.textContent = current === questions.length - 1 ? "See results" : "Next";
}

function showFinal() {
    quizSection.classList.add("hidden");
    finalSection.classList.remove("hidden");
    scoreE1.textContent = "You scored " + score + "out of " + questions.length + ".";

    const pct = score / questions.length;
    if (pct >= 0.9) ratingE1.textContent = "Excellent. You have sharp phishing instincts.";
    else if (pct >= 0.6) ratingE1.textContent = "Good. Review the red flags you missed and try again. ";
    else ratingE1.textContent = "Keep practicing. Check sender domains, urgency, and where links really go.";

}
function restart() {
    current = 0;
    score = 0;
    finalSection.classList.add("hidden");
    quizSection.classList.remove("hidden");
    showQuestion();
}

// ---- Events ----
btnPhish.addEventListener("click", function () { answer(true); });
btnLegit.addEventListener("click", function () { answer(false); });

nextBtn.addEventListener("click", function () {
    if (current >= questions.length) showFinal();
    else showQuestion();
});
