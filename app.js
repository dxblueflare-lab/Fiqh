// FiqhApp - Main JavaScript File

// ==================== LESSON DATA ====================
const lessonsData = [
    {
        id: 1,
        title: "Introduction to Islamic Jurisprudence (Fiqh)",
        description: "Learn the fundamentals of Fiqh, its sources, and the importance of understanding Islamic law.",
        category: "fundamentals",
        level: "beginner",
        duration: "30 min",
        icon: "fa-book-quran",
        content: `
            <h2>What is Fiqh?</h2>
            <p>Fiqh (Islamic jurisprudence) is the human understanding of the Shariah (Islamic law), which is derived from the Quran and the Sunnah (teachings and practices of Prophet Muhammad ﷺ).</p>
            
            <blockquote>
                "Whoever Allah wishes good for, He gives them understanding of the religion." - Prophet Muhammad ﷺ
            </blockquote>
            
            <h2>The Sources of Fiqh</h2>
            <p>Islamic jurisprudence is derived from four primary sources:</p>
            <ol>
                <li><strong>The Quran</strong> - The holy book of Islam, the primary and most authoritative source</li>
                <li><strong>The Sunnah</strong> - The teachings, actions, and approvals of Prophet Muhammad ﷺ</li>
                <li><strong>Ijma (Consensus)</strong> - Agreement of Islamic scholars on a point of Islamic law</li>
                <li><strong>Qiyas (Analogical Reasoning)</strong> - Deducing rulings for new issues based on similar existing issues</li>
            </ol>
            
            <h2>The Importance of Learning Fiqh</h2>
            <p>Understanding Fiqh is essential for every Muslim because it:</p>
            <ul>
                <li>Guides us in performing worship correctly</li>
                <li>Helps us distinguish between what is permissible and impermissible</li>
                <li>Provides solutions to contemporary issues from an Islamic perspective</li>
                <li>Enables us to live a balanced life according to Islamic principles</li>
            </ul>
            
            <h2>The Major Schools of Thought</h2>
            <p>Over time, four major schools of Sunni Fiqh emerged:</p>
            <ul>
                <li><strong>Hanafi</strong> - Founded by Imam Abu Hanifah</li>
                <li><strong>Maliki</strong> - Founded by Imam Malik</li>
                <li><strong>Shafi'i</strong> - Founded by Imam Al-Shafi'i</li>
                <li><strong>Hanbali</strong> - Founded by Imam Ahmad ibn Hanbal</li>
            </ul>
            
            <p>Each school has its methodology and specific rulings, but they all share the same fundamental principles and sources.</p>
        `
    },
    {
        id: 2,
        title: "The Pillars of Islam",
        description: "Understand the five fundamental pillars that form the foundation of Islamic practice.",
        category: "fundamentals",
        level: "beginner",
        duration: "25 min",
        icon: "fa-star-and-crescent",
        content: `
            <h2>The Five Pillars of Islam</h2>
            <p>The Prophet Muhammad ﷺ said: "Islam is built upon five pillars:"</p>
            
            <h2>1. Shahadah (Declaration of Faith)</h2>
            <p>The first pillar is the declaration of faith: <em>"Ash-hadu an la ilaha illa Allah, wa ash-hadu anna Muhammadan Rasulu Allah"</em></p>
            <p>This means: "I bear witness that there is no god but Allah, and I bear witness that Muhammad is the Messenger of Allah."</p>
            
            <h2>2. Salah (Prayer)</h2>
            <p>The second pillar is the establishment of five daily prayers:</p>
            <ul>
                <li>Fajr (Dawn prayer)</li>
                <li>Dhuhr (Noon prayer)</li>
                <li>Asr (Afternoon prayer)</li>
                <li>Maghrib (Sunset prayer)</li>
                <li>Isha (Night prayer)</li>
            </ul>
            
            <h2>3. Zakah (Obligatory Charity)</h2>
            <p>An annual charitable obligation of 2.5% on savings and wealth that meets the nisab (minimum threshold).</p>
            
            <h2>4. Sawm (Fasting)</h2>
            <p>Fasting during the month of Ramadan from dawn until sunset.</p>
            
            <h2>5. Hajj (Pilgrimage)</h2>
            <p>Pilgrimage to Makkah at least once in a lifetime for those who are physically and financially able.</p>
            
            <blockquote>
                These five pillars form the framework of a Muslim's life and worship.
            </blockquote>
        `
    },
    {
        id: 3,
        title: "How to Perform Salah (Prayer)",
        description: "A comprehensive guide to performing the five daily prayers correctly.",
        category: "prayer",
        level: "beginner",
        duration: "45 min",
        icon: "fa-person-praying",
        content: `
            <h2>The Importance of Prayer</h2>
            <p>Prayer is the second pillar of Islam and one of the most important acts of worship. It was the first obligation made mandatory by Allah and will be the first deed questioned about on the Day of Judgment.</p>
            
            <h2>Conditions of Prayer</h2>
            <p>Before performing prayer, certain conditions must be met:</p>
            <ol>
                <li>Being in a state of purity (Wudu/ablution)</li>
                <li>Wearing clean clothes</li>
                <li>Praying in a clean place</li>
                <li>Facing the Qiblah (direction of Ka'bah in Makkah)</li>
                <li>The time for that particular prayer must have entered</li>
            </ol>
            
            <h2>Steps of Prayer</h2>
            
            <h3>1. Intention (Niyyah)</h3>
            <p>Make the intention in your heart for which prayer you are performing.</p>
            
            <h3>2. Takbiratul Ihram</h3>
            <p>Raise your hands to your ears and say <em>"Allahu Akbar"</em> (Allah is the Greatest).</p>
            
            <h3>3. Standing (Qiyam)</h3>
            <p>Place your right hand over your left hand on your chest. Recite Surah Al-Fatihah followed by another Surah or verses.</p>
            
            <h3>4. Bowing (Ruku)</h3>
            <p>Say <em>"Allahu Akbar"</em> and bow down, placing your hands on your knees. Say <em>"Subhana Rabbiyal Adheem"</em> three times.</p>
            
            <h3>5. Rising from Ruku (I'tidal)</h3>
            <p>Rise saying <em>"Sami' Allahu liman hamidah"</em>, then say <em>"Rabbana lakal hamd"</em>.</p>
            
            <h3>6. Prostration (Sujud)</h3>
            <p>Go into prostration saying <em>"Allahu Akbar"</em>. Place your forehead, nose, both palms, both knees, and both feet on the ground. Say <em>"Subhana Rabbiyal A'la"</em> three times.</p>
            
            <h3>7. Sitting Between Prostrations</h3>
            <p>Say <em>"Allahu Akbar"</em> and sit up. Make supplication between the two prostrations.</p>
            
            <h3>8. Second Prostration</h3>
            <p>Repeat the prostration as before.</p>
            
            <h3>9. Tashahhud (Testification)</h3>
            <p>After completing the required units (rak'ahs), sit and recite the Tashahhud.</p>
            
            <h3>10. Tasleem (Conclusion)</h3>
            <p>End the prayer by turning your face to the right saying <em>"Assalamu Alaikum wa Rahmatullah"</em>, then to the left repeating the same.</p>
        `
    },
    {
        id: 4,
        title: "Ablution (Wudu) - Step by Step",
        description: "Learn the proper method of performing ablution before prayer.",
        category: "prayer",
        level: "beginner",
        duration: "20 min",
        icon: "fa-droplet",
        content: `
            <h2>What is Wudu?</h2>
            <p>Wudu (ablution) is the Islamic procedure for cleansing parts of the body using water before standing in prayer. It is a condition for the validity of prayer.</p>
            
            <h2>The Obligatory Acts of Wudu</h2>
            <ol>
                <li><strong>Washing the face</strong> - Including rinsing the mouth and sniffing water into the nose</li>
                <li><strong>Washing the arms</strong> - Up to and including the elbows</li>
                <li><strong>Wiping the head</strong> - Passing wet hands over the head</li>
                <li><strong>Washing the feet</strong> - Up to and including the ankles</li>
            </ol>
            
            <h2>The Complete Method of Wudu</h2>
            
            <h3>Step 1: Intention</h3>
            <p>Make the intention in your heart to perform wudu for the sake of Allah.</p>
            
            <h3>Step 2: Say Bismillah</h3>
            <p>Begin by saying <em>"Bismillah"</em> (In the name of Allah).</p>
            
            <h3>Step 3: Wash the Hands</h3>
            <p>Wash both hands up to the wrists three times.</p>
            
            <h3>Step 4: Rinse the Mouth</h3>
            <p>Take water into your mouth and rinse it, then spit it out. Repeat three times.</p>
            
            <h3>Step 5: Clean the Nose</h3>
            <p>Sniff water into your nose with your right hand, then blow it out with your left hand. Repeat three times.</p>
            
            <h3>Step 6: Wash the Face</h3>
            <p>Wash your entire face three times, from the hairline to the chin and from ear to ear.</p>
            
            <h3>Step 7: Wash the Arms</h3>
            <p>Wash your right arm up to and including the elbow three times, then repeat with the left arm.</p>
            
            <h3>Step 8: Wipe the Head</h3>
            <p>With wet hands, pass them over your head from the forehead to the back and return to the front. Do this once.</p>
            
            <h3>Step 9: Wipe the Ears</h3>
            <p>Wipe the inside and outside of both ears with your index fingers and thumbs. Do this once.</p>
            
            <h3>Step 10: Wash the Feet</h3>
            <p>Wash your right foot up to and including the ankle three times, ensuring water reaches between the toes. Repeat with the left foot.</p>
            
            <blockquote>
                The Prophet ﷺ said: "Whoever performs wudu perfectly, their sins will come out from their body, even from under their nails." - Sahih Muslim
            </blockquote>
        `
    },
    {
        id: 5,
        title: "Rules of Fasting in Ramadan",
        description: "Everything you need to know about the rules and etiquette of fasting.",
        category: "fasting",
        level: "beginner",
        duration: "35 min",
        icon: "fa-moon",
        content: `
            <h2>The Obligation of Fasting</h2>
            <p>Fasting during the month of Ramadan is the fourth pillar of Islam. It is obligatory upon every adult, sane, and able Muslim.</p>
            
            <blockquote>
                "O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous." - Quran 2:183
            </blockquote>
            
            <h2>Conditions of Fasting</h2>
            <h3>Conditions for Obligation:</h3>
            <ul>
                <li>Being Muslim</li>
                <li>Being of sound mind</li>
                <li>Being an adult</li>
                <li>Being physically able</li>
                <li>Being resident (not traveling)</li>
            </ul>
            
            <h3>Conditions for Validity:</h3>
            <ul>
                <li>Intention (Niyyah) - Must be made before dawn</li>
                <li>Refraining from all nullifiers from dawn to sunset</li>
            </ul>
            
            <h2>Nullifiers of Fasting</h2>
            <p>The following actions invalidate the fast:</p>
            <ol>
                <li>Eating or drinking intentionally</li>
                <li>Sexual intercourse</li>
                <li>Intentional vomiting</li>
                <li>Menstruation or post-childbirth bleeding</li>
                <li>Injecting nutrition</li>
            </ol>
            
            <h2>Sunnah Acts During Fasting</h2>
            <ul>
                <li>Eating the pre-dawn meal (Suhoor)</li>
                <li>Delaying Suhoor as close to Fajr as possible</li>
                <li>Breaking the fast immediately after sunset</li>
                <li>Breaking the fast with fresh dates, or dry dates, or water</li>
                <li>Making supplication when breaking the fast</li>
                <li>Increasing in Quran recitation and charity</li>
            </ul>
            
            <h2>Those Exempt from Fasting</h2>
            <ul>
                <li><strong>The ill and travelers</strong> - Must make up the days later</li>
                <li><strong>Elderly who cannot fast</strong> - Must feed a poor person for each day</li>
                <li><strong>Pregnant and nursing women</strong> - If they fear harm, they make up days later</li>
                <li><strong>Menstruating women</strong> - Must make up the days later</li>
            </ul>
        `
    },
    {
        id: 6,
        title: "Zakah - Obligatory Charity",
        description: "Understanding the rules, calculation, and distribution of Zakah.",
        category: "charity",
        level: "intermediate",
        duration: "40 min",
        icon: "fa-hand-holding-heart",
        content: `
            <h2>What is Zakah?</h2>
            <p>Zakah is the third pillar of Islam. It is an obligatory annual charity for Muslims who meet the necessary criteria of wealth.</p>
            
            <blockquote>
                "And establish prayer and give Zakah." - Quran 2:43
            </blockquote>
            
            <h2>Nisab (Minimum Threshold)</h2>
            <p>Zakah becomes obligatory when one's wealth reaches the nisab:</p>
            <ul>
                <li><strong>Gold:</strong> 85 grams (approximately)</li>
                <li><strong>Silver:</strong> 595 grams (approximately)</li>
                <li><strong>Cash and savings:</strong> Equivalent to the value of 85g of gold or 595g of silver</li>
            </ul>
            
            <h2>Rate of Zakah</h2>
            <p>The standard rate is <strong>2.5%</strong> (1/40th) of total savings and wealth that has been held for one lunar year.</p>
            
            <h2>What is Subject to Zakah?</h2>
            <ul>
                <li>Cash and bank accounts</li>
                <li>Gold and silver</li>
                <li>Business merchandise</li>
                <li>Livestock</li>
                <li>Agricultural produce</li>
            </ul>
            
            <h2>Who Receives Zakah?</h2>
            <p>Allah has specified eight categories in the Quran (9:60):</p>
            <ol>
                <li><strong>The poor (Fuqara)</strong></li>
                <li><strong>The needy (Masakin)</strong></li>
                <li><strong>Zakah administrators</strong></li>
                <li><strong>Those whose hearts are to be reconciled</strong></li>
                <li><strong>Freeing captives</strong></li>
                <li><strong>Those in debt</strong></li>
                <li><strong>In the cause of Allah</strong></li>
                <li><strong>The traveler</strong></li>
            </ol>
            
            <h2>When is Zakah Due?</h2>
            <p>Zakah is due once a lunar year has passed on wealth that meets or exceeds the nisab. Many scholars recommend paying it during Ramadan for greater reward.</p>
        `
    },
    {
        id: 7,
        title: "Guide to Hajj (Pilgrimage)",
        description: "A complete guide to performing the pilgrimage to Makkah.",
        category: "pilgrimage",
        level: "intermediate",
        duration: "60 min",
        icon: "fa-kaaba",
        content: `
            <h2>The Obligation of Hajj</h2>
            <p>Hajj is the fifth pillar of Islam. It is obligatory once in a lifetime for every Muslim who is physically and financially able.</p>
            
            <blockquote>
                "And [due] to Allah from the people is a pilgrimage to the House - for whoever is able to find thereto a way." - Quran 3:97
            </blockquote>
            
            <h2>Types of Hajj</h2>
            <ul>
                <li><strong>Hajj al-Tamattu</strong> - Performing Umrah first, then Hajj (most common)</li>
                <li><strong>Hajj al-Qiran</strong> - Combining Umrah and Hajj together</li>
                <li><strong>Hajj al-Ifrad</strong> - Performing Hajj only</li>
            </ul>
            
            <h2>Steps of Hajj</h2>
            
            <h3>Day 1: 8th Dhul Hijjah - Mina</h3>
            <ul>
                <li>Enter the state of Ihram</li>
                <li>Travel to Mina</li>
                <li>Spend the night in Mina praying and worshipping</li>
            </ul>
            
            <h3>Day 2: 9th Dhul Hijjah - Arafat</h3>
            <ul>
                <li>Travel to the plain of Arafat</li>
                <li>Stand in supplication from noon until sunset (this is the most essential pillar of Hajj)</li>
                <li>Travel to Muzdalifah after sunset</li>
                <li>Spend the night under the stars</li>
            </ul>
            
            <h3>Day 3: 10th Dhul Hijjah - Eid Day</h3>
            <ul>
                <li>Collect 49 pebbles at Muzdalifah</li>
                <li>Travel to Mina</li>
                <li>Stone the largest pillar (Jamarat al-Aqabah) with 7 pebbles</li>
                <li>Perform the animal sacrifice (or have it done on your behalf)</li>
                <li>Shave or trim your hair</li>
                <li>Travel to Makkah and perform Tawaf al-Qiran</li>
            </ul>
            
            <h3>Days 4-6: 11th-13th Dhul Hijjah</h3>
            <ul>
                <li>Stone all three pillars on each day</li>
                <li>Spend the nights in Mina</li>
            </ul>
            
            <h2>Important Duas for Hajj</h2>
            <p>The most common supplication during Hajj is the Talbiyah:</p>
            <blockquote>
                "Labbayk Allahumma Labbayk, Labbayk La Sharika Laka Labbayk. Innal Hamda Wan Ni'mata Laka Wal Mulk, La Sharika Lak."
            </blockquote>
            <p>"Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise, blessings and dominion are Yours. You have no partner."</p>
        `
    },
    {
        id: 8,
        title: "Marriage in Islam",
        description: "Understanding the Islamic rules and etiquette of marriage.",
        category: "family",
        level: "intermediate",
        duration: "40 min",
        icon: "fa-ring",
        content: `
            <h2>The Importance of Marriage in Islam</h2>
            <p>Marriage is a highly encouraged act in Islam and is considered half of one's faith.</p>
            
            <blockquote>
                The Prophet ﷺ said: "When a man marries, he has fulfilled half of his religion, so let him fear Allah with regard to the other half." - Bayhaqi
            </blockquote>
            
            <h2>Conditions of a Valid Marriage</h2>
            <ol>
                <li><strong>Consent of both parties</strong> - Both the bride and groom must agree to the marriage</li>
                <li><strong>Wali (guardian)</strong> - The bride must have a guardian (usually her father)</li>
                <li><strong>Two witnesses</strong> - At least two reliable male witnesses</li>
                <li><strong>Mahr (dowry)</strong> - A gift from the groom to the bride</li>
                <li><strong>Public announcement</strong> - The marriage should be publicly announced</li>
            </ol>
            
            <h2>The Marriage Contract</h2>
            <p>The marriage contract (Nikah) involves:</p>
            <ul>
                <li>A proposal (Ijab) from one party</li>
                <li>An acceptance (Qubul) from the other party</li>
                <li>Agreement on the Mahr</li>
                <li>Presence of the Wali and witnesses</li>
            </ul>
            
            <h2>Rights and Responsibilities</h2>
            
            <h3>Husband's Rights:</h3>
            <ul>
                <li>Obedience in matters that do not contradict Allah's commands</li>
                <li>Guarding his honor and property</li>
                <li>Managing the household</li>
            </ul>
            
            <h3>Wife's Rights:</h3>
            <ul>
                <li>Financial support (housing, food, clothing)</li>
                <li>Kind and fair treatment</li>
                <li>Education and spiritual growth</li>
                <li>Protection and care</li>
            </ul>
            
            <h2>The Wedding Celebration</h2>
            <p>It is recommended to:</p>
            <ul>
                <li>Hold a wedding feast (Walimah)</li>
                <li>Invite people regardless of their status</li>
                <li>Make supplications for the couple</li>
                <li>Avoid extravagance and forbidden practices</li>
            </ul>
        `
    },
    {
        id: 9,
        title: "Islamic Dietary Laws",
        description: "Learn about halal and haram food in Islam and the rules of consumption.",
        category: "daily-life",
        level: "beginner",
        duration: "25 min",
        icon: "fa-utensils",
        content: `
            <h2>Halal and Haram</h2>
            <p>Islam provides clear guidelines on what is permissible (halal) and impermissible (haram) to consume.</p>
            
            <blockquote>
                "He has only forbidden to you dead animals, blood, the flesh of swine, and that which has been dedicated to other than Allah." - Quran 2:173
            </blockquote>
            
            <h2>Prohibited (Haram) Foods</h2>
            <ul>
                <li><strong>Pork and its by-products</strong></li>
                <li><strong>Animals that died before being slaughtered</strong></li>
                <li><strong>Blood</strong></li>
                <li><strong>Animals slaughtered in the name of other than Allah</strong></li>
                <li><strong>Carnivorous animals with fangs</strong></li>
                <li><strong>Birds of prey with talons</strong></li>
                <li><strong>Intoxicants (alcohol, drugs)</strong></li>
            </ul>
            
            <h2>Permitted (Halal) Foods</h2>
            <p>All other foods are generally permissible unless proven otherwise. This includes:</p>
            <ul>
                <li>Fruits and vegetables</li>
                <li>Grains and legumes</li>
                <li>Properly slaughtered animals</li>
                <li>Fish and seafood (according to most scholars)</li>
                <li>Dairy products</li>
            </ul>
            
            <h2>Rules of Slaughtering</h2>
            <p>For meat to be halal, the following conditions must be met:</p>
            <ol>
                <li>The animal must be slaughtered by a sane adult Muslim</li>
                <li>Allah's name must be mentioned (saying "Bismillah, Allahu Akbar")</li>
                <li>The throat must be cut swiftly with a sharp knife</li>
                <li>The blood must be fully drained</li>
                <li>The animal must not see the blade before slaughter</li>
            </ol>
            
            <h2>Eating Etiquette</h2>
            <ul>
                <li>Say "Bismillah" before eating</li>
                <li>Eat with your right hand</li>
                <li>Eat from what is nearest to you</li>
                <li>Say "Alhamdulillah" after finishing</li>
                <li>Do not criticize or waste food</li>
                <li>Share your food with others</li>
            </ul>
        `
    },
    {
        id: 10,
        title: "Islamic Business Transactions",
        description: "Understanding the rules of trade, commerce, and finance in Islam.",
        category: "daily-life",
        level: "advanced",
        duration: "50 min",
        icon: "fa-handshake",
        content: `
            <h2>Principles of Islamic Commerce</h2>
            <p>Islam provides comprehensive guidelines for conducting business in a fair and ethical manner.</p>
            
            <blockquote>
                "Allah has permitted trade and has forbidden interest." - Quran 2:275
            </blockquote>
            
            <h2>Permissible Business Practices</h2>
            <ul>
                <li>Buying and selling with mutual consent</li>
                <li>Profit-making through legitimate trade</li>
                <li>Partnership agreements (Musharakah)</li>
                <li>Leasing and renting</li>
                <li>Honest advertising and marketing</li>
            </ul>
            
            <h2>Prohibited Business Practices</h2>
            
            <h3>1. Riba (Interest/Usury)</h3>
            <p>All forms of interest are strictly forbidden. This includes:</p>
            <ul>
                <li>Interest-based loans</li>
                <li>Interest-bearing accounts</li>
                <li>Mortgage interest</li>
            </ul>
            
            <h3>2. Gharar (Excessive Uncertainty)</h3>
            <p>Transactions involving excessive uncertainty or deception are prohibited:</p>
            <ul>
                <li>Selling what you do not own</li>
                <li>Ambiguous contracts</li>
                <li>Insurance with excessive uncertainty</li>
            </ul>
            
            <h3>3. Maysir (Gambling)</h3>
            <p>All forms of gambling and games of chance for money are forbidden.</p>
            
            <h2>Islamic Finance Alternatives</h2>
            <ul>
                <li><strong>Murabaha</strong> - Cost-plus financing</li>
                <li><strong>Ijara</strong> - Leasing agreements</li>
                <li><strong>Mudaraba</strong> - Profit-sharing partnerships</li>
                <li><strong>Sukuk</strong> - Islamic bonds</li>
            </ul>
            
            <h2>Ethics in Business</h2>
            <ul>
                <li>Be honest and transparent</li>
                <li>Do not cheat or deceive</li>
                <li>Fulfill contracts and promises</li>
                <li>Pay workers fairly and on time</li>
                <li>Avoid monopolies and price manipulation</li>
                <li>Give charity from your earnings</li>
            </ul>
        `
    },
    {
        id: 11,
        title: "Funeral Rites in Islam",
        description: "A guide to the Islamic procedures for handling death and funerals.",
        category: "daily-life",
        level: "advanced",
        duration: "45 min",
        icon: "fa-hands-praying",
        content: `
            <h2>When Death Approaches</h2>
            <p>When a Muslim is near death, it is recommended to:</p>
            <ul>
                <li>Encourage them to recite the Shahadah</li>
                <li>Recite Quran, especially Surah Yasin</li>
                <li>Make supplications for them</li>
                <li>Face them towards the Qiblah if possible</li>
            </ul>
            
            <h2>After Death</h2>
            <ol>
                <li>Close the eyes and cover the body</li>
                <li>Prepare the body as soon as possible</li>
                <li>Inform the community to attend the funeral</li>
                <li>Expedite the burial process</li>
            </ol>
            
            <h2>Washing the Body (Ghusl)</h2>
            <p>The body should be washed an odd number of times (3, 5, or 7):</p>
            <ul>
                <li>Start with the right side</li>
                <li>Use water and sidr (lotus leaves) or soap</li>
                <li>The final wash should include camphor</li>
                <li>Handle the body with respect and dignity</li>
            </ul>
            
            <h2>Shrouding (Kafan)</h2>
            <p>The body should be wrapped in simple white cloth:</p>
            <ul>
                <li>For men: Three pieces of cloth</li>
                <li>For women: Five pieces (garment, head covering, veil, and two wraps)</li>
            </ul>
            
            <h2>Funeral Prayer (Salat al-Janazah)</h2>
            <p>The prayer consists of four Takbirs without bowing or prostration:</p>
            <ol>
                <li>First Takbir - Recite Surah Al-Fatihah</li>
                <li>Second Takbir - Send blessings upon the Prophet ﷺ</li>
                <li>Third Takbir - Make supplication for the deceased</li>
                <li>Fourth Takbir - Say "Assalamu Alaikum"</li>
            </ol>
            
            <h2>Burial</h2>
            <ul>
                <li>The body should be placed on its right side facing the Qiblah</li>
                <li>The grave should be deep enough to prevent odors</li>
                <li>It is forbidden to cremate the dead</li>
                <li>Mourners should make supplications for the deceased</li>
            </ul>
        `
    },
    {
        id: 12,
        title: "Purification (Taharah)",
        description: "Understanding the different levels of purification required in Islam.",
        category: "prayer",
        level: "intermediate",
        duration: "35 min",
        icon: "fa-shower",
        content: `
            <h2>Importance of Purification</h2>
            <p>Purification (Taharah) is a prerequisite for many acts of worship, especially prayer.</p>
            
            <blockquote>
                "Indeed, Allah loves those who are constantly repentant and loves those who purify themselves." - Quran 2:222
            </blockquote>
            
            <h2>Types of Purification</h2>
            
            <h3>1. Wudu (Minor Ablution)</h3>
            <p>Required for:</p>
            <ul>
                <li>Performing prayer</li>
                <li>Touching the Quran</li>
                <li>Performing Tawaf</li>
            </ul>
            
            <h3>2. Ghusl (Major Ablution)</h3>
            <p>Full body wash required after:</p>
            <ul>
                <li>Sexual intercourse</li>
                <li>Emission of semen (with desire)</li>
                <li>End of menstruation</li>
                <li>End of post-childbirth bleeding</li>
                <li>Death</li>
            </ul>
            
            <h3>3. Tayammum (Dry Ablution)</h3>
            <p>Performed with clean dust/soil when water is:</p>
            <ul>
                <li>Not available</li>
                <li>Harmful to use (due to illness)</li>
                <li>Insufficient for both drinking and purification</li>
            </ul>
            
            <h2>Things that Break Wudu</h2>
            <ul>
                <li>Using the bathroom</li>
                <li>Passing gas</li>
                <li>Deep sleep</li>
                <li>Loss of consciousness</li>
                <li>Touching private parts with hand</li>
                <li>Eating camel meat (according to some scholars)</li>
            </ul>
            
            <h2>Method of Ghusl</h2>
            <ol>
                <li>Make intention</li>
                <li>Say Bismillah</li>
                <li>Wash the private parts</li>
                <li>Perform complete Wudu</li>
                <li>Pour water over the entire body three times</li>
                <li>Ensure water reaches every part of the body</li>
            </ol>
        `
    }
];

// ==================== CATEGORIES DATA ====================
const categoriesData = [
    {
        id: "fundamentals",
        name: "Fundamentals",
        description: "Basic principles and foundations of Islamic jurisprudence",
        icon: "fa-book-quran",
        color: "#10b981"
    },
    {
        id: "prayer",
        name: "Prayer (Salah)",
        description: "Rules and guides related to Islamic prayer",
        icon: "fa-person-praying",
        color: "#3b82f6"
    },
    {
        id: "fasting",
        name: "Fasting (Sawm)",
        description: "Understanding the rules of fasting in Islam",
        icon: "fa-moon",
        color: "#8b5cf6"
    },
    {
        id: "charity",
        name: "Charity (Zakah)",
        description: "Obligatory charity and wealth distribution",
        icon: "fa-hand-holding-heart",
        color: "#f59e0b"
    },
    {
        id: "pilgrimage",
        name: "Pilgrimage (Hajj)",
        description: "Complete guide to performing Hajj",
        icon: "fa-kaaba",
        color: "#ec4899"
    },
    {
        id: "family",
        name: "Family Life",
        description: "Marriage, divorce, and family relations in Islam",
        icon: "fa-ring",
        color: "#ef4444"
    },
    {
        id: "daily-life",
        name: "Daily Life",
        description: "Islamic guidance for everyday activities",
        icon: "fa-sun",
        color: "#14b8a6"
    }
];

// ==================== APP STATE ====================
const appState = {
    currentSection: 'home',
    currentLesson: null,
    currentView: 'grid',
    completedLessons: JSON.parse(localStorage.getItem('completedLessons') || '[]'),
    bookmarkedLessons: JSON.parse(localStorage.getItem('bookmarkedLessons') || '[]'),
    studyTime: JSON.parse(localStorage.getItem('studyTime') || '{}'),
    theme: localStorage.getItem('theme') || 'light'
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeTheme();
    initializeSearch();
    renderHomePage();
    renderLessonsPage();
    renderCategoriesPage();
    renderProgressPage();
    updateStats();
});

// ==================== NAVIGATION ====================
function initializeNavigation() {
    // Desktop navigation
    const navLinks = document.querySelectorAll('.nav-link, .view-all');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            if (section) {
                navigateToSection(section);
            }
        });
    });

    // Mobile navigation
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
    });

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            if (section) {
                navigateToSection(section);
                mobileMenu.classList.remove('active');
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!mobileMenu.contains(e.target) && e.target !== mobileMenuBtn) {
            mobileMenu.classList.remove('active');
        }
    });

    // Back to lessons button
    const backBtn = document.getElementById('backToLessons');
    if (backBtn) {
        backBtn.addEventListener('click', function() {
            navigateToSection('lessons');
        });
    }

    // Start learning button
    const startBtn = document.getElementById('startLearningBtn');
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            navigateToSection('lessons');
        });
    }
}

function navigateToSection(sectionId) {
    // Update nav links
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === sectionId) {
            link.classList.add('active');
        }
    });

    // Update sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    appState.currentSection = sectionId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== THEME ====================
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    
    // Apply saved theme
    if (appState.theme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', function() {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        
        if (isDark) {
            document.body.removeAttribute('data-theme');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            appState.theme = 'light';
        } else {
            document.body.setAttribute('data-theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            appState.theme = 'dark';
        }
        
        localStorage.setItem('theme', appState.theme);
    });
}

// ==================== SEARCH ====================
function initializeSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchModal = document.getElementById('searchModal');
    const closeSearch = document.getElementById('closeSearch');
    const searchInput = document.getElementById('searchInput');

    searchBtn.addEventListener('click', function() {
        searchModal.classList.add('active');
        searchInput.focus();
    });

    closeSearch.addEventListener('click', function() {
        searchModal.classList.remove('active');
        searchInput.value = '';
        document.getElementById('searchResults').innerHTML = '';
    });

    searchInput.addEventListener('input', function() {
        performSearch(this.value);
    });

    // Close on escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            searchModal.classList.remove('active');
            searchInput.value = '';
            document.getElementById('searchResults').innerHTML = '';
        }
    });
}

function performSearch(query) {
    const searchResults = document.getElementById('searchResults');
    
    if (!query || query.length < 2) {
        searchResults.innerHTML = '';
        return;
    }

    const results = lessonsData.filter(lesson => 
        lesson.title.toLowerCase().includes(query.toLowerCase()) ||
        lesson.description.toLowerCase().includes(query.toLowerCase()) ||
        lesson.category.toLowerCase().includes(query.toLowerCase())
    );

    if (results.length === 0) {
        searchResults.innerHTML = '<div class="empty-state"><i class="fas fa-search"></i><p>No results found</p></div>';
        return;
    }

    searchResults.innerHTML = results.map(lesson => `
        <div class="search-result-item" data-lesson-id="${lesson.id}">
            <h4>${lesson.title}</h4>
            <p>${lesson.description}</p>
        </div>
    `).join('');

    // Add click handlers
    searchResults.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', function() {
            const lessonId = parseInt(this.dataset.lessonId);
            openLesson(lessonId);
            document.getElementById('searchModal').classList.remove('active');
            document.getElementById('searchInput').value = '';
            searchResults.innerHTML = '';
        });
    });
}

// ==================== HOME PAGE ====================
function renderHomePage() {
    renderFeaturedLessons();
    renderRecentLessons();
}

function renderFeaturedLessons() {
    const container = document.getElementById('featuredLessons');
    const featuredLessons = lessonsData.slice(0, 3);
    
    container.innerHTML = featuredLessons.map(lesson => createLessonCard(lesson)).join('');
    
    // Add click handlers
    container.querySelectorAll('.lesson-card').forEach(card => {
        card.addEventListener('click', function() {
            openLesson(parseInt(this.dataset.lessonId));
        });
    });
}

function renderRecentLessons() {
    const container = document.getElementById('recentLessons');
    const recentLessons = lessonsData.slice(-3).reverse();
    
    container.innerHTML = recentLessons.map(lesson => createLessonListItem(lesson)).join('');
    
    // Add click handlers
    container.querySelectorAll('.lesson-list-item').forEach(item => {
        item.addEventListener('click', function() {
            openLesson(parseInt(this.dataset.lessonId));
        });
    });
}

// ==================== LESSONS PAGE ====================
function renderLessonsPage() {
    populateCategoryFilter();
    renderAllLessons();
    
    // Filter controls
    const categoryFilter = document.getElementById('categoryFilter');
    const levelFilter = document.getElementById('levelFilter');
    
    categoryFilter.addEventListener('change', renderAllLessons);
    levelFilter.addEventListener('change', renderAllLessons);
    
    // View toggle
    const viewBtns = document.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            viewBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            appState.currentView = this.dataset.view;
            renderAllLessons();
        });
    });
}

function populateCategoryFilter() {
    const select = document.getElementById('categoryFilter');
    categoriesData.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.id;
        option.textContent = cat.name;
        select.appendChild(option);
    });
}

function renderAllLessons() {
    const container = document.getElementById('lessonsContainer');
    const categoryFilter = document.getElementById('categoryFilter').value;
    const levelFilter = document.getElementById('levelFilter').value;
    
    let filtered = lessonsData;
    
    if (categoryFilter !== 'all') {
        filtered = filtered.filter(l => l.category === categoryFilter);
    }
    
    if (levelFilter !== 'all') {
        filtered = filtered.filter(l => l.level === levelFilter);
    }
    
    if (filtered.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-book"></i><p>No lessons found</p></div>';
        return;
    }
    
    if (appState.currentView === 'grid') {
        container.className = 'lessons-container';
        container.innerHTML = `<div class="lessons-grid">${filtered.map(lesson => createLessonCard(lesson)).join('')}</div>`;
    } else {
        container.className = 'lessons-container';
        container.innerHTML = `<div class="lessons-list">${filtered.map(lesson => createLessonListItem(lesson)).join('')}</div>`;
    }
    
    // Add click handlers
    container.querySelectorAll('.lesson-card, .lesson-list-item').forEach(item => {
        item.addEventListener('click', function() {
            openLesson(parseInt(this.dataset.lessonId));
        });
    });
}

// ==================== CATEGORIES PAGE ====================
function renderCategoriesPage() {
    const container = document.getElementById('categoriesGrid');
    
    container.innerHTML = categoriesData.map(cat => {
        const count = lessonsData.filter(l => l.category === cat.id).length;
        return `
            <div class="category-card" data-category="${cat.id}">
                <div class="category-icon" style="background: linear-gradient(135deg, ${cat.color}, ${cat.color}dd)">
                    <i class="fas ${cat.icon}"></i>
                </div>
                <h3>${cat.name}</h3>
                <p>${cat.description}</p>
                <span class="category-count">${count} lesson${count !== 1 ? 's' : ''}</span>
            </div>
        `;
    }).join('');
    
    // Add click handlers
    container.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            navigateToSection('lessons');
            document.getElementById('categoryFilter').value = category;
            renderAllLessons();
        });
    });
}

// ==================== PROGRESS PAGE ====================
function renderProgressPage() {
    renderProgressOverview();
    renderBookmarks();
}

function renderProgressOverview() {
    const total = lessonsData.length;
    const completed = appState.completedLessons.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    document.getElementById('overallProgress').textContent = `${percentage}%`;
    document.getElementById('progressFill').style.width = `${percentage}%`;
    document.getElementById('completedCount').textContent = completed;
    document.getElementById('remainingCount').textContent = total - completed;
    
    // Progress by category
    const container = document.getElementById('progressCategories');
    container.innerHTML = categoriesData.map(cat => {
        const catLessons = lessonsData.filter(l => l.category === cat.id);
        const catCompleted = catLessons.filter(l => appState.completedLessons.includes(l.id)).length;
        const catPercentage = catLessons.length > 0 ? Math.round((catCompleted / catLessons.length) * 100) : 0;
        
        return `
            <div class="progress-category-card">
                <h4><i class="fas ${cat.icon}" style="color: ${cat.color}"></i> ${cat.name}</h4>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${catPercentage}%; background: linear-gradient(90deg, ${cat.color}, ${cat.color}cc)"></div>
                </div>
                <p class="text-secondary" style="font-size: 0.875rem;">${catCompleted}/${catLessons.length} lessons (${catPercentage}%)</p>
            </div>
        `;
    }).join('');
}

function renderBookmarks() {
    const container = document.getElementById('bookmarksList');
    
    if (appState.bookmarkedLessons.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-bookmark"></i><p>No bookmarked lessons yet</p></div>';
        return;
    }
    
    const bookmarked = lessonsData.filter(l => appState.bookmarkedLessons.includes(l.id));
    container.innerHTML = bookmarked.map(lesson => createLessonListItem(lesson)).join('');
    
    // Add click handlers
    container.querySelectorAll('.lesson-list-item').forEach(item => {
        item.addEventListener('click', function() {
            openLesson(parseInt(this.dataset.lessonId));
        });
    });
}

// ==================== LESSON VIEW ====================
function openLesson(lessonId) {
    const lesson = lessonsData.find(l => l.id === lessonId);
    if (!lesson) return;
    
    appState.currentLesson = lesson;
    
    // Render lesson content
    const contentContainer = document.getElementById('lessonContent');
    const isCompleted = appState.completedLessons.includes(lessonId);
    const isBookmarked = appState.bookmarkedLessons.includes(lessonId);
    
    contentContainer.innerHTML = `
        <div class="lesson-content-header">
            <h1>${lesson.title}</h1>
            <div class="lesson-content-meta">
                <span><i class="fas fa-folder"></i> ${getCategoryName(lesson.category)}</span>
                <span><i class="fas fa-signal"></i> ${capitalizeFirst(lesson.level)}</span>
                <span><i class="fas fa-clock"></i> ${lesson.duration}</span>
            </div>
        </div>
        <div class="lesson-body">
            ${lesson.content}
        </div>
        <div class="lesson-actions-bar">
            <button class="btn ${isCompleted ? 'btn-secondary' : 'btn-primary'}" id="completeLessonBtn">
                <i class="fas ${isCompleted ? 'fa-check-circle' : 'fa-circle'}"></i>
                ${isCompleted ? 'Completed' : 'Mark as Complete'}
            </button>
            <button class="btn btn-secondary" id="bookmarkLessonBtn">
                <i class="fas ${isBookmarked ? 'fa-bookmark' : 'fa-bookmark'}"></i>
                ${isBookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>
        </div>
    `;
    
    // Event listeners
    document.getElementById('completeLessonBtn').addEventListener('click', function() {
        toggleLessonComplete(lessonId);
    });
    
    document.getElementById('bookmarkLessonBtn').addEventListener('click', function() {
        toggleLessonBookmark(lessonId);
    });
    
    // Lesson navigation
    const navContainer = document.getElementById('lessonNavigation');
    const currentIndex = lessonsData.findIndex(l => l.id === lessonId);
    const prevLesson = currentIndex > 0 ? lessonsData[currentIndex - 1] : null;
    const nextLesson = currentIndex < lessonsData.length - 1 ? lessonsData[currentIndex + 1] : null;
    
    navContainer.innerHTML = `
        ${prevLesson ? `
            <div class="lesson-nav-btn" data-lesson-id="${prevLesson.id}">
                <i class="fas fa-arrow-left"></i>
                <span>Previous Lesson</span>
                <p class="text-secondary">${prevLesson.title}</p>
            </div>
        ` : '<div></div>'}
        ${nextLesson ? `
            <div class="lesson-nav-btn" data-lesson-id="${nextLesson.id}" style="text-align: right;">
                <i class="fas fa-arrow-right"></i>
                <span>Next Lesson</span>
                <p class="text-secondary">${nextLesson.title}</p>
            </div>
        ` : '<div></div>'}
    `;
    
    // Add click handlers
    navContainer.querySelectorAll('.lesson-nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            openLesson(parseInt(this.dataset.lessonId));
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
    
    // Navigate to lesson view
    navigateToSection('lessonView');
    
    // Track study time
    trackStudyTime(lessonId);
}

function toggleLessonComplete(lessonId) {
    const index = appState.completedLessons.indexOf(lessonId);
    
    if (index === -1) {
        appState.completedLessons.push(lessonId);
    } else {
        appState.completedLessons.splice(index, 1);
    }
    
    localStorage.setItem('completedLessons', JSON.stringify(appState.completedLessons));
    updateStats();
    
    // Re-render current lesson
    if (appState.currentLesson && appState.currentLesson.id === lessonId) {
        openLesson(lessonId);
    }
    
    // Update progress if on progress page
    if (appState.currentSection === 'progress') {
        renderProgressPage();
    }
}

function toggleLessonBookmark(lessonId) {
    const index = appState.bookmarkedLessons.indexOf(lessonId);
    
    if (index === -1) {
        appState.bookmarkedLessons.push(lessonId);
    } else {
        appState.bookmarkedLessons.splice(index, 1);
    }
    
    localStorage.setItem('bookmarkedLessons', JSON.stringify(appState.bookmarkedLessons));
    
    // Re-render current lesson
    if (appState.currentLesson && appState.currentLesson.id === lessonId) {
        openLesson(lessonId);
    }
    
    // Update bookmarks if on progress page
    if (appState.currentSection === 'progress') {
        renderBookmarks();
    }
}

function trackStudyTime(lessonId) {
    const startTime = Date.now();
    
    // Update when leaving the page
    const handleVisibilityChange = () => {
        if (document.hidden) {
            const endTime = Date.now();
            const minutesSpent = (endTime - startTime) / 60000;
            
            if (!appState.studyTime[lessonId]) {
                appState.studyTime[lessonId] = 0;
            }
            
            appState.studyTime[lessonId] += minutesSpent;
            localStorage.setItem('studyTime', JSON.stringify(appState.studyTime));
        }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
}

// ==================== HELPERS ====================
function createLessonCard(lesson) {
    const isCompleted = appState.completedLessons.includes(lesson.id);
    
    return `
        <div class="lesson-card" data-lesson-id="${lesson.id}">
            <div class="lesson-thumbnail">
                <i class="fas ${lesson.icon}"></i>
                <span class="lesson-badge">${capitalizeFirst(lesson.level)}</span>
            </div>
            <div class="lesson-content-preview">
                <h3 class="lesson-title">${lesson.title}</h3>
                <p class="lesson-description">${lesson.description}</p>
                <div class="lesson-meta">
                    <span><i class="fas fa-clock"></i> ${lesson.duration}</span>
                    ${isCompleted ? '<span style="color: var(--primary-color);"><i class="fas fa-check-circle"></i> Completed</span>' : ''}
                </div>
            </div>
        </div>
    `;
}

function createLessonListItem(lesson) {
    const isCompleted = appState.completedLessons.includes(lesson.id);
    const isBookmarked = appState.bookmarkedLessons.includes(lesson.id);
    
    return `
        <div class="lesson-list-item" data-lesson-id="${lesson.id}">
            <div class="lesson-icon">
                <i class="fas ${lesson.icon}"></i>
            </div>
            <div class="lesson-info">
                <h3>${lesson.title}</h3>
                <p>${lesson.description}</p>
                <p style="margin-top: 0.5rem; font-size: 0.75rem;">
                    <span class="lesson-level ${lesson.level}">${capitalizeFirst(lesson.level)}</span>
                    <span style="margin-left: 0.5rem; color: var(--text-tertiary);">
                        <i class="fas fa-clock"></i> ${lesson.duration}
                    </span>
                    ${isCompleted ? '<span style="margin-left: 0.5rem; color: var(--primary-color);"><i class="fas fa-check-circle"></i></span>' : ''}
                    ${isBookmarked ? '<span style="margin-left: 0.5rem; color: var(--accent-color);"><i class="fas fa-bookmark"></i></span>' : ''}
                </p>
            </div>
        </div>
    `;
}

function getCategoryName(categoryId) {
    const category = categoriesData.find(c => c.id === categoryId);
    return category ? category.name : categoryId;
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function updateStats() {
    const totalLessons = lessonsData.length;
    const totalCategories = categoriesData.length;
    const completedLessons = appState.completedLessons.length;
    
    // Calculate total study hours
    let totalMinutes = 0;
    Object.values(appState.studyTime).forEach(minutes => {
        totalMinutes += minutes;
    });
    const studyHours = Math.round(totalMinutes / 60);
    
    // Animate numbers
    animateNumber('totalLessons', totalLessons);
    animateNumber('totalCategories', totalCategories);
    animateNumber('completedLessons', completedLessons);
    animateNumber('studyHours', studyHours);
}

function animateNumber(elementId, target) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let current = 0;
    const increment = Math.ceil(target / 20);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = current;
    }, 50);
}
