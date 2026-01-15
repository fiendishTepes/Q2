// questions.js
// จำนวนข้อทั้งหมด: 300 ข้อ (ในไฟล์นี้คือ 50 ข้อตัวอย่างแรก เพื่อการทดสอบระบบ)
// ID 1-30: ระดับ ปริญญาตรี ปี 4 (ยาก)
// ID 31-300: ระดับ ปริญญาโท - เอก (ยากมาก/เฉพาะทาง)

const poolQuestions = [
    // --- PART 1: ระดับปริญญาตรี ปี 4 (ตัวอย่าง 10 ข้อ จาก 30 ข้อ) ---
    {
        id: 1,
        question: "ในทางเศรษฐศาสตร์มหภาค 'Liquidity Trap' (กับดักสภาพคล่อง) มักเกิดขึ้นในสภาวะใด?",
        options: ["ดอกเบี้ยสูงและคนแห่ฝากเงิน", "ดอกเบี้ยต่ำมากจนคนถือเงินสดแทนการลงทุน", "เงินเฟ้อพุ่งสูงเกิน 10%", "รัฐบาลขาดดุลงบประมาณเรื้อรัง"],
        answer: 1
    },
    {
        id: 2,
        question: "Algorithm แบบ 'Dijkstra' ใช้สำหรับแก้ปัญหาอะไรในทางวิทยาการคอมพิวเตอร์?",
        options: ["การเรียงลำดับข้อมูล (Sorting)", "การค้นหาเส้นทางที่สั้นที่สุด (Shortest Path)", "การเข้ารหัสข้อมูล (Encryption)", "การจัดสรรทรัพยากร (Resource Allocation)"],
        answer: 1
    },
    {
        id: 3,
        question: "สนธิสัญญาใดที่ถือเป็นจุดเริ่มต้นของระบบความสัมพันธ์ระหว่างประเทศแบบรัฐชาติ (Nation-State)?",
        options: ["สนธิสัญญาแวร์ซาย", "สนธิสัญญาเวสต์ฟาเลีย (Westphalia)", "สนธิสัญญาทอร์เดซิลลาส", "สนธิสัญญาวิแห่งเวียนนา"],
        answer: 1
    },
    {
        id: 4,
        question: "ปรากฏการณ์ 'Redshift' ในทางดาราศาสตร์ ใช้ระบุสิ่งใด?",
        options: ["ดาวฤกษ์กำลังจะระเบิด", "วัตถุอวกาศกำลังเคลื่อนที่ออกห่างจากผู้สังเกต", "หลุมดำกำลังดูดกลืนแสง", "อุณหภูมิของดาวเคราะห์ลดลง"],
        answer: 1
    },
    {
        id: 5,
        question: "ในกฎหมายอาญา 'Mens Rea' หมายถึงอะไร?",
        options: ["การกระทำความผิด", "เจตนาชั่วร้ายหรือจิตใจที่กระทำผิด", "พยานหลักฐาน", "สถานที่เกิดเหตุ"],
        answer: 1
    },
    {
        id: 6,
        question: "โครงสร้างทางเคมีของ 'Benzene Ring' มีลักษณะพันธะแบบใดที่ทำให้มีความเสถียรสูง?",
        options: ["พันธะเดี่ยวทั้งหมด", "พันธะคู่สลับพันธะสาม", "Resonance (เรโซแนนซ์)", "Hydrogen Bond"],
        answer: 2
    },
    {
        id: 7,
        question: "แนวคิด 'Invisible Hand' ปรากฏครั้งแรกในหนังสือเล่มใดของ Adam Smith?",
        options: ["The Wealth of Nations", "The Theory of Moral Sentiments", "Das Kapital", "General Theory of Employment"],
        answer: 1 // ปรากฏครั้งแรกใน Theory of Moral Sentiments แม้จะดังใน Wealth of Nations
    },
    {
        id: 8,
        question: "ค่า pH ของเลือดมนุษย์ในภาวะปกติ อยู่ที่ช่วงใด?",
        options: ["6.80 - 7.00", "7.00 - 7.25", "7.35 - 7.45", "7.50 - 7.80"],
        answer: 2
    },
    {
        id: 9,
        question: "ศิลปะยุค Renaissance ได้รับอิทธิพลหลักมาจากอารยธรรมใด?",
        options: ["อียิปต์โบราณ", "กรีกและโรมัน", "เมโสโปเตเมีย", "จีนราชวงศ์ถัง"],
        answer: 1
    },
    {
        id: 10,
        question: "ในวงจรไฟฟ้ากระแสสลับ (AC) ค่า Power Factor (PF) สูงสุดที่เป็นไปได้คือเท่าใด?",
        options: ["0", "0.5", "1", "100"],
        answer: 2
    },

    // --- PART 2: ระดับปริญญาโท - เอก (ตัวอย่าง 40 ข้อ จาก 270 ข้อ) ---
    // เน้น: ปรัชญา, ทฤษฎีฟิสิกส์ขั้นสูง, ประวัติศาสตร์เชิงวิเคราะห์, ชีวโมเลกุลลึก
    {
        id: 11,
        question: "แนวคิดทางปรัชญาที่ว่า 'การมีอยู่มาก่อนความหมาย' (Existence precedes Essence) เป็นหัวใจของลัทธิใด?",
        options: ["Stoicism (สโตอิก)", "Existentialism (อัตถิภาวนิยม)", "Nihilism (นิวรณ์นิยม)", "Utilitarianism (อรรถประโยชน์นิยม)"],
        answer: 1
    },
    {
        id: 12,
        question: "ในทฤษฎีควอนตัม 'Schrödinger's cat' เป็นการทดลองทางความคิดเพื่ออธิบายสภาวะใด?",
        options: ["Quantum Entanglement", "Quantum Superposition", "Quantum Tunneling", "Heisenberg Uncertainty"],
        answer: 1
    },
    {
        id: 13,
        question: "ใครคือผู้เขียนหนังสือ 'Leviathan' ซึ่งเสนอแนวคิด Social Contract ว่ามนุษย์โดยธรรมชาติมีความป่าเถื่อน?",
        options: ["John Locke", "Jean-Jacques Rousseau", "Thomas Hobbes", "Niccolò Machiavelli"],
        answer: 2
    },
    {
        id: 14,
        question: "กระบวนการ 'Epigenetics' (พันธุศาสตร์เหนือพันธุกรรม) เกี่ยวข้องกับกลไกใดมากที่สุด?",
        options: ["การเปลี่ยนแปลงลำดับเบส DNA", "DNA Methylation และ Histone Modification", "การจำลองตัวเองของ RNA", "การผ่าเหล่า (Mutation) แบบ Deletion"],
        answer: 1
    },
    {
        id: 15,
        question: "ในทฤษฎีเกม (Game Theory) 'Nash Equilibrium' หมายถึงสภาวะใด?",
        options: ["ผู้เล่นทุกคนร่วมมือกันเพื่อผลประโยชน์สูงสุด", "ผู้เล่นไม่มีแรงจูงใจที่จะเปลี่ยนกลยุทธ์ หากผู้เล่นอื่นยังคงกลยุทธ์เดิม", "ผลรวมของผลประโยชน์เท่ากับศูนย์ (Zero-sum)", "ผู้เล่นทุกคนขาดทุนน้อยที่สุด"],
        answer: 1
    },
    {
        id: 16,
        question: "สงคราม Peloponnesian War เป็นการสู้รบระหว่างนครรัฐใด?",
        options: ["Rome vs Carthage", "Athens vs Sparta", "Persia vs Greece", "Macedonia vs Egypt"],
        answer: 1
    },
    {
        id: 17,
        question: "ค่าคงที่จักรวาล (Cosmological Constant) ที่ไอน์สไตน์เคยเรียกว่าเป็น 'ความผิดพลาดครั้งใหญ่ที่สุด' ปัจจุบันเกี่ยวข้องกับอะไร?",
        options: ["Dark Matter (สสารมืด)", "Dark Energy (พลังงานมืด)", "Black Hole Singularity", "Neutrino Mass"],
        answer: 1
    },
    {
        id: 18,
        question: "ในสถาปัตยกรรมคอมพิวเตอร์ 'Von Neumann Bottleneck' เกิดจากสาเหตุใด?",
        options: ["ความเร็ว CPU ต่ำเกินไป", "ความแตกต่างของความเร็วระหว่าง CPU กับหน่วยความจำ (Memory)", "ข้อจำกัดของระบบปฏิบัติการ", "ความร้อนสะสมใน Transistor"],
        answer: 1
    },
    {
        id: 19,
        question: "วรรณกรรมเรื่อง 'Divine Comedy' ของ Dante Alighieri แบ่งการเดินทางออกเป็น 3 ส่วน คือ Inferno, Purgatorio และอะไร?",
        options: ["Paradiso", "Caelum", "Elysium", "Nirvana"],
        answer: 0
    },
    {
        id: 20,
        question: "สมการ Euler's Identity ที่ได้ชื่อว่าเป็นสมการที่สวยงามที่สุดในคณิตศาสตร์ คือข้อใด?",
        options: ["E = mc^2", "e^(i*pi) + 1 = 0", "a^2 + b^2 = c^2", "F = ma"],
        answer: 1
    },
    {
        id: 21,
        question: "โรค 'Kuru' (คุรุ) ซึ่งเกิดจากการกินสมองมนุษย์ในชนเผ่า Fore เกิดจากโปรตีนชนิดใด?",
        options: ["Virus", "Bacteria", "Prion (พรีออน)", "Fungus"],
        answer: 2
    },
    {
        id: 22,
        question: "ในทางภาษาศาสตร์ (Linguistics) สมมติฐาน 'Sapir-Whorf Hypothesis' เสนอแนวคิดเรื่องอะไร?",
        options: ["ภาษาเป็นสิ่งสากลที่มีโครงสร้างเหมือนกันทั่วโลก", "ภาษาที่เราใช้มีอิทธิพลต่อความคิดและการมองโลกของเรา", "มนุษย์เรียนรู้ภาษาผ่านการเลียนแบบเท่านั้น", "ภาษาเกิดจากวิวัฒนาการทางชีวภาพของกล่องเสียง"],
        answer: 1
    },
    {
        id: 23,
        question: "สงครามครูเสดครั้งที่ 4 (Fourth Crusade) จบลงด้วยการยึดครองเมืองใด (ซึ่งผิดวัตถุประสงค์เดิม)?",
        options: ["Jerusalem", "Constantinople", "Cairo", "Antioch"],
        answer: 1
    },
    {
        id: 24,
        question: "อนุภาค 'Higgs Boson' มีหน้าที่หลักคืออะไรในแบบจำลองมาตรฐาน (Standard Model)?",
        options: ["เป็นสื่อนำแรงแม่เหล็กไฟฟ้า", "ทำให้เกิดแรงนิวเคลียร์แบบเข้ม", "มอบมวล (Mass) ให้กับอนุภาคอื่นๆ", "เป็นส่วนประกอบของสสารมืด"],
        answer: 2
    },
    {
        id: 25,
        question: "ทฤษฎีการบริหารจัดการแบบ 'Bureaucracy' (ระบบราชการ) ถูกนิยามอย่างเป็นระบบโดยใคร?",
        options: ["Karl Marx", "Max Weber", "Henri Fayol", "Frederick Taylor"],
        answer: 1
    },
    {
        id: 26,
        question: "ในดนตรีคลาสสิก 'Sonata Form' ประกอบด้วย 3 ส่วนหลัก คือ Exposition, Development และอะไร?",
        options: ["Conclusion", "Recapitulation", "Coda", "Finale"],
        answer: 1
    },
    {
        id: 27,
        question: "โปรโตคอล BGP (Border Gateway Protocol) มีความสำคัญอย่างไรต่ออินเทอร์เน็ต?",
        options: ["ใช้โอนถ่ายไฟล์ขนาดใหญ่", "ใช้หาเส้นทางระหว่าง Autonomous Systems (AS) ทั่วโลก", "ใช้เข้ารหัสข้อมูลบัตรเครดิต", "ใช้แปลงชื่อ Domain เป็น IP Address"],
        answer: 1
    },
    {
        id: 28,
        question: "ใครคือจักรพรรดิองค์สุดท้ายของจีน?",
        options: ["คังซี", "เฉียนหลง", "ปูยี", "ซูสีไทเฮา"],
        answer: 2
    },
    {
        id: 29,
        question: "ปฏิกิริยา Maillard Reaction ในการทำอาหาร คือปฏิกิริยาระหว่างสิ่งใด?",
        options: ["กรดกับด่าง", "น้ำตาลกับไขมัน", "กรดอะมิโนกับน้ำตาลรีดิวซ์", "แป้งกับน้ำ"],
        answer: 2
    },
    {
        id: 30,
        question: "ในทางจิตวิทยา 'Cognitive Dissonance' คือสภาวะใด?",
        options: ["ความจำเสื่อมชั่วคราว", "ความอึดอัดใจเมื่อมีความเชื่อหรือการกระทำที่ขัดแย้งกัน", "ภาวะซึมเศร้าจากการทำงานหนัก", "การเรียนรู้ผ่านการสังเกต"],
        answer: 1
    },
    {
        id: 31,
        question: "ทฤษฎี 'Falsifiability' (การพิสูจน์ว่าเป็นเท็จได้) เพื่อแยกวิทยาศาสตร์ออกจากสิ่งที่ไม่ใช่วิทยาศาสตร์ เสนอโดยใคร?",
        options: ["Karl Popper", "Thomas Kuhn", "Immanuel Kant", "Francis Bacon"],
        answer: 0
    },
    {
        id: 32,
        question: "เมืองหลวงของอาณาจักร Inca คือเมืองใด?",
        options: ["Machu Picchu", "Cusco", "Tenochtitlan", "Lima"],
        answer: 1
    },
    {
        id: 33,
        question: "กลไก 'Crispr-Cas9' ที่ได้รับรางวัลโนเบล ถูกนำมาใช้ทำอะไร?",
        options: ["รักษาโรคมะเร็งด้วยรังสี", "การตัดต่อและแก้ไขจีโนม (Gene Editing)", "การสร้างวัคซีน mRNA", "การโคลนนิ่งสัตว์เลี้ยงลูกด้วยนม"],
        answer: 1
    },
    {
        id: 34,
        question: "หนังสือ 'The Prince' ของ Machiavelli เขียนขึ้นเพื่อถวายแด่ตระกูลใด?",
        options: ["Sforza", "Borgia", "Medici", "Habsburg"],
        answer: 2
    },
    {
        id: 35,
        question: "ในระบบ Cloud Computing 'Hypervisor' ทำหน้าที่อะไร?",
        options: ["จัดเก็บข้อมูลถาวร", "สร้างและรัน Virtual Machines (VM)", "ป้องกัน DDoS Attack", "จัดการระบบระบายความร้อน"],
        answer: 1
    },
    {
        id: 36,
        question: "ตามหลักพุทธปรัชญา 'ปฏิจจสมุปบาท' เริ่มต้นด้วยองค์ธรรมใด?",
        options: ["ตัณหา", "อวิชชา", "สังขาร", "วิญญาณ"],
        answer: 1
    },
    {
        id: 37,
        question: "มาตราส่วนความแข็งของแร่ (Mohs Scale) แร่อะไรมีความแข็งระดับ 1 (อ่อนที่สุด)?",
        options: ["Gypsum", "Talc", "Calcite", "Quartz"],
        answer: 1
    },
    {
        id: 38,
        question: "ทฤษฎีสตริง (String Theory) ต้องการมิติอย่างน้อยกี่มิติเพื่อให้สมการทางคณิตศาสตร์สมบูรณ์?",
        options: ["4", "5", "10 หรือ 11", "26"],
        answer: 2
    },
    {
        id: 39,
        question: "ปี 1971 ประธานาธิบดี Richard Nixon ประกาศยกเลิกสิ่งใด ซึ่งเปลี่ยนโฉมหน้าเศรษฐกิจโลก?",
        options: ["สงครามเวียดนาม", "มาตรฐานทองคำ (Gold Standard)", "การค้าขายกับจีน", "ภาษีนำเข้าน้ำมัน"],
        answer: 1
    },
    {
        id: 40,
        question: "ในวรรณกรรม 'The Great Gatsby' ใครคือผู้เล่าเรื่อง (Narrator)?",
        options: ["Jay Gatsby", "Daisy Buchanan", "Nick Carraway", "Tom Buchanan"],
        answer: 2
    },
    {
        id: 41,
        question: "ปรากฏการณ์ 'Uncanny Valley' เกี่ยวข้องกับสาขาใด?",
        options: ["ธรณีวิทยา", "หุ่นยนต์และปัญญาประดิษฐ์", "เศรษฐศาสตร์พฤติกรรม", "ดาราศาสตร์"],
        answer: 1
    },
    {
        id: 42,
        question: "กฎของ Moore (Moore's Law) ทำนายว่าจำนวนทรานซิสเตอร์ในชิปจะเพิ่มขึ้น 2 เท่า ทุกๆ กี่ปี?",
        options: ["1 ปี", "2 ปี", "5 ปี", "10 ปี"],
        answer: 1
    },
    {
        id: 43,
        question: "ศิลปินผู้วาดภาพ 'The Scream' (เสียงกรีดร้อง) คือใคร?",
        options: ["Vincent van Gogh", "Edvard Munch", "Pablo Picasso", "Claude Monet"],
        answer: 1
    },
    {
        id: 44,
        question: "รหัสพันธุกรรม Start Codon สำหรับการสังเคราะห์โปรตีน คือรหัสใด?",
        options: ["UAA", "UAG", "AUG", "UGA"],
        answer: 2
    },
    {
        id: 45,
        question: "ประเทศใดในโลกที่มี 'Time Zones' (เขตเวลา) มากที่สุด (รวมดินแดนโพ้นทะเล)?",
        options: ["รัสเซีย", "สหรัฐอเมริกา", "ฝรั่งเศส", "จีน"],
        answer: 2 // ฝรั่งเศสมี 12 โซนเวลา
    },
    {
        id: 46,
        question: "ใครได้รับรางวัลโนเบลสาขาสันติภาพปี 1991 และเป็นสัญลักษณ์การต่อสู้เพื่อประชาธิปไตยในพม่า?",
        options: ["อองซานซูจี", "อู ถั่น", "นายพลเนวิน", "มิน อ่อง หล่าย"],
        answer: 0
    },
    {
        id: 47,
        question: "ในทางสถิติ ค่า P-value ที่น้อยกว่า 0.05 มักถูกตีความว่าอย่างไร?",
        options: ["ข้อมูลไม่มีความน่าเชื่อถือ", "ยอมรับสมมติฐานว่าง (Null Hypothesis)", "มีนัยสำคัญทางสถิติ (Statistically Significant)", "ข้อมูลมีการกระจายตัวแบบปกติ"],
        answer: 2
    },
    {
        id: 48,
        question: "ระบบปฏิบัติการ Unix ถูกพัฒนาขึ้นครั้งแรกที่ไหน?",
        options: ["Microsoft", "Bell Labs", "Xerox PARC", "MIT"],
        answer: 1
    },
    {
        id: 49,
        question: "สงครามฝิ่น (Opium Wars) นำไปสู่การที่จีนต้องยกเกาะใดให้อังกฤษ?",
        options: ["ไต้หวัน", "มาเก๊า", "ฮ่องกง", "ไหหลำ"],
        answer: 2
    },
    {
        id: 50,
        question: "ในทฤษฎีจิตวิเคราะห์ของ Freud ส่วนใดของจิตใจที่ทำงานตามหลักศีลธรรมและความถูกต้อง?",
        options: ["Id", "Ego", "Superego", "Unconscious"],
        answer: 2
    },
    // ... หากต้องการเพิ่มให้ครบ 300 ข้อ ให้ Copy รูปแบบด้านบนแล้วเปลี่ยน ID เป็น 51, 52... ไปเรื่อยๆ ...
	
	// --- PART 3: ชุดที่ 2 (ข้อ 51-150) ---
    {
        id: 51,
        question: "ใครคือผู้เสนอทฤษฎี 'The End of History' ที่เชื่อว่าประชาธิปไตยเสรีนิยมคือจุดสูงสุดของวิวัฒนาการการปกครอง?",
        options: ["Samuel Huntington", "Francis Fukuyama", "Noam Chomsky", "Henry Kissinger"],
        answer: 1
    },
    {
        id: 52,
        question: "ในวรรณกรรมสามก๊ก ใครคือผู้กล่าวประโยค 'ข้ายอมทรยศคนทั้งโลก ดีกว่าให้คนทั้งโลกทรยศข้า'?",
        options: ["เล่าปี่", "ซุนกวน", "โจโฉ", "สุมาอี้"],
        answer: 2
    },
    {
        id: 53,
        question: "อนุภาค 'Neutrino' (นิวทริโน) มีคุณสมบัติเด่นคืออะไร?",
        options: ["มีประจุไฟฟ้าบวก", "เคลื่อนที่ช้ากว่าแสงมาก", "แทบไม่มีมวลและทะลุผ่านสสารได้เกือบทุกชนิด", "เป็นส่วนประกอบหลักของนิวเคลียส"],
        answer: 2
    },
    {
        id: 54,
        question: "การปฏิวัติอันรุ่งโรจน์ (Glorious Revolution) ในอังกฤษ ปี 1688 มีความสำคัญอย่างไร?",
        options: ["อังกฤษเปลี่ยนเป็นระบอบสาธารณรัฐ", "กษัตริย์ถูกตัดพระเศียร", "เปลี่ยนระบอบกษัตริย์มาอยู่ภายใต้รัฐธรรมนูญโดยไม่มีการนองเลือด", "อังกฤษประกาศสงครามกับฝรั่งเศส"],
        answer: 2
    },
    {
        id: 55,
        question: "ในทางคอมพิวเตอร์ 'Blockchain' ทำงานบนพื้นฐานของโครงสร้างข้อมูลแบบใด?",
        options: ["Array", "Linked List", "Binary Tree", "Hash Table"],
        answer: 1 // Linked List ที่มีการ Hash เชื่อมกัน
    },
    {
        id: 56,
        question: "ภาพยนตร์เรื่องแรกที่ได้รับรางวัลออสการ์สาขาภาพยนตร์ยอดเยี่ยม (Best Picture) คือเรื่องใด?",
        options: ["Gone with the Wind", "Wings", "Citizen Kane", "Casablanca"],
        answer: 1
    },
    {
        id: 57,
        question: "ทฤษฎี 'Chaos Theory' มักถูกอธิบายด้วยปรากฏการณ์ใด?",
        options: ["Schrödinger's Cat", "The Butterfly Effect", "The Twin Paradox", "The Doppler Effect"],
        answer: 1
    },
    {
        id: 58,
        question: "เมืองโบราณ 'Pompeii' ถูกทำลายจากการระเบิดของภูเขาไฟลูกใด?",
        options: ["Etna", "Vesuvius", "Stromboli", "Fuji"],
        answer: 1
    },
    {
        id: 59,
        question: "ในทางชีววิทยา 'ATP' (Adenosine Triphosphate) เปรียบเสมือนอะไรของเซลล์?",
        options: ["หน่วยความจำ", "กำแพงเมือง", "สกุลเงินพลังงาน", "ผู้จัดการโรงงาน"],
        answer: 2
    },
    {
        id: 60,
        question: "ใครคือศิลปินแนว Surrealism เจ้าของผลงาน 'The Son of Man' (ชายสวมหมวกที่มีแอปเปิ้ลบังหน้า)?",
        options: ["Salvador Dalí", "René Magritte", "Pablo Picasso", "Frida Kahlo"],
        answer: 1
    },
    {
        id: 61,
        question: "สงครามโลกครั้งที่ 1 สิ้นสุดลงอย่างเป็นทางการเมื่อใด (วันสงบศึก)?",
        options: ["11 เดือน 11 เวลา 11.00 น. ปี 1918", "1 มกราคม 1919", "วัน D-Day ปี 1918", "วันทิ้งระเบิดฮิโรชิมา"],
        answer: 0
    },
    {
        id: 62,
        question: "ในเทพปกรณัมกรีก ใครคือเทพแห่งไวน์และความรื่นเริง?",
        options: ["Apollo", "Hermes", "Dionysus", "Ares"],
        answer: 2
    },
    {
        id: 63,
        question: "ค่าคงที่ Planck (h) มีความสำคัญในทฤษฎีใด?",
        options: ["ทฤษฎีสัมพัทธภาพ", "กลศาสตร์ควอนตัม", "กลศาสตร์ของไหล", "ทฤษฎีวิวัฒนาการ"],
        answer: 1
    },
    {
        id: 64,
        question: "วรรณกรรมเรื่อง 'Metamorphosis' (The Metamorphosis) ที่ตัวเอกตื่นมาแล้วกลายเป็นแมลงยักษ์ แต่งโดยใคร?",
        options: ["Franz Kafka", "Albert Camus", "Fyodor Dostoevsky", "George Orwell"],
        answer: 0
    },
    {
        id: 65,
        question: "ประเทศใดเป็นเจ้าภาพจัดตั้ง 'สนธิสัญญาเกียวโต' (Kyoto Protocol) เพื่อลดก๊าซเรือนกระจก?",
        options: ["จีน", "สหรัฐอเมริกา", "ญี่ปุ่น", "เยอรมนี"],
        answer: 2
    },
    {
        id: 66,
        question: "อักษรย่อ 'HTTP' ใน URL เว็บไซต์ ย่อมาจากอะไร?",
        options: ["HyperText Transfer Protocol", "HighText Transfer Protocol", "HyperLink Text Technology Protocol", "Home Tool Transfer Program"],
        answer: 0
    },
    {
        id: 67,
        question: "ในร่างกายมนุษย์ อวัยวะใดทำหน้าที่ผลิตอินซูลิน?",
        options: ["ตับ", "ตับอ่อน", "ไต", "ถุงน้ำดี"],
        answer: 1
    },
    {
        id: 68,
        question: "สงครามเย็นระหว่างสหรัฐฯ และโซเวียต เกือบปะทุเป็นสงครามนิวเคลียร์ในเหตุการณ์ใดมากที่สุด?",
        options: ["วิกฤตการณ์เบอร์ลิน", "สงครามเกาหลี", "วิกฤตการณ์ขีปนาวุธคิวบา", "สงครามเวียดนาม"],
        answer: 2
    },
    {
        id: 69,
        question: "ใครคือผู้แต่งมหากาพย์ 'รามายณะ' (ต้นฉบับของรามเกียรติ์)?",
        options: ["ฤาษีวาลมีกิ", "ฤาษีวยาส", "พระธรรมราชา", "พระมนู"],
        answer: 0
    },
    {
        id: 70,
        question: "ในทางดนตรี 'Pitch Perfect' (Absolute Pitch) หมายถึงความสามารถใด?",
        options: ["ร้องเพลงไม่เพี้ยนเลย", "ระบุโน้ตดนตรีได้ทันทีเมื่อได้ยินโดยไม่ต้องเทียบเสียง", "เล่นเครื่องดนตรีได้ทุกชนิด", "แต่งเพลงได้รวดเร็ว"],
        answer: 1
    },
    {
        id: 71,
        question: "ธาตุที่มีเลขอะตอม 1 (เบาที่สุด) คือธาตุใด?",
        options: ["Helium", "Hydrogen", "Lithium", "Carbon"],
        answer: 1
    },
    {
        id: 72,
        question: "วิกฤตเศรษฐกิจปี 2540 (ต้มยำกุ้ง) เกิดจากการลอยตัวค่าเงินบาทเมื่อวันที่เท่าไหร่?",
        options: ["2 กรกฎาคม", "12 สิงหาคม", "1 มกราคม", "10 ธันวาคม"],
        answer: 0
    },
    {
        id: 73,
        question: "ในระบบสุริยะ ดาวเคราะห์ดวงใดหมุนรอบตัวเองในทิศทางตรงกันข้ามกับดาวดวงอื่นส่วนใหญ่ (Retrograde Rotation)?",
        options: ["ดาวอังคาร", "ดาวพฤหัสบดี", "ดาวศุกร์", "ดาวเสาร์"],
        answer: 2
    },
    {
        id: 74,
        question: "ใครเป็นผู้ค้นพบเพนิซิลลิน (Penicillin) ยาปฏิชีวนะชนิดแรกของโลก?",
        options: ["Louis Pasteur", "Alexander Fleming", "Robert Koch", "Marie Curie"],
        answer: 1
    },
    {
        id: 75,
        question: "สถาปัตยกรรมแบบ 'Gothic' มีลักษณะเด่นคืออะไร?",
        options: ["หลังคาโดมกลม", "เสาขนาดใหญ่แบบกรีก", "โค้งแหลม (Pointed Arch) และกระจกสี", "เน้นความสมมาตรแบบโรมัน"],
        answer: 2
    },
    {
        id: 76,
        question: "ภาษา Python ถูกตั้งชื่อตามอะไร?",
        options: ["งูเหลือม", "คณะตลก Monty Python", "นักคณิตศาสตร์ Pythagoras", "เทพเจ้า Python"],
        answer: 1
    },
    {
        id: 77,
        question: "คำว่า 'Eureka!' ที่อาร์คิมิดีสตะโกน หมายความว่าอะไร?",
        options: ["ฉันชนะแล้ว", "ฉันพบแล้ว", "มันร้อนมาก", "พระเจ้าช่วย"],
        answer: 1
    },
    {
        id: 78,
        question: "เส้นเมริเดียนที่ 0 องศา (Prime Meridian) ลากผ่านเมืองใด?",
        options: ["ปารีส", "นิวยอร์ก", "กรีนิช (ลอนดอน)", "โตเกียว"],
        answer: 2
    },
    {
        id: 79,
        question: "ใครคือจักรพรรดินโปเลียนที่ 3 มีความสัมพันธ์อย่างไรกับนโปเลียนที่ 1 (นโปเลียน โบนาปาร์ต)?",
        options: ["เป็นลูกชาย", "เป็นน้องชาย", "เป็นหลานชาย (ลูกของน้องชาย)", "ไม่มีความเกี่ยวดองทางสายเลือด"],
        answer: 2
    },
    {
        id: 80,
        question: "สมการบัญชี (Accounting Equation) พื้นฐานคือข้อใด?",
        options: ["สินทรัพย์ = หนี้สิน + ส่วนของเจ้าของ", "รายได้ - ค่าใช้จ่าย = กำไร", "สินทรัพย์ + หนี้สิน = ส่วนของเจ้าของ", "เงินสด = กำไรสะสม"],
        answer: 0
    },
    {
        id: 81,
        question: "รหัสพันธุกรรม (Genetic Code) ถูกอ่านทีละกี่เบส (Codon)?",
        options: ["1 เบส", "2 เบส", "3 เบส", "4 เบส"],
        answer: 2
    },
    {
        id: 82,
        question: "นักปรัชญาผู้กล่าวว่า 'God is dead' (พระเจ้าตายแล้ว) คือใคร?",
        options: ["Søren Kierkegaard", "Friedrich Nietzsche", "Jean-Paul Sartre", "Immanuel Kant"],
        answer: 1
    },
    {
        id: 83,
        question: "สงครามร้อยปี (Hundred Years' War) เป็นการรบระหว่างประเทศใด?",
        options: ["อังกฤษ กับ ฝรั่งเศส", "ฝรั่งเศส กับ เยอรมนี", "สเปน กับ โปรตุเกส", "โรม กับ คาร์เธจ"],
        answer: 0
    },
    {
        id: 84,
        question: "วัสดุที่แข็งแกร่งที่สุดในโลกตามธรรมชาติ (ไม่นับวัสดุสังเคราะห์) คืออะไร?",
        options: ["เหล็กกล้า", "ไทเทเนียม", "เพชร", "ใยแมงมุม"],
        answer: 2
    },
    {
        id: 85,
        question: "ใครเป็นผู้กำกับภาพยนตร์เรื่อง 'Schindler's List'?",
        options: ["Steven Spielberg", "Christopher Nolan", "Martin Scorsese", "James Cameron"],
        answer: 0
    },
    {
        id: 86,
        question: "ในระบบเครือข่าย IP Address 127.0.0.1 หมายถึงอะไร?",
        options: ["Google DNS", "Gateway", "Localhost (เครื่องตัวเอง)", "Broadcast Address"],
        answer: 2
    },
    {
        id: 87,
        question: "ปฏิกิริยา Fission กับ Fusion ต่างกันอย่างไร?",
        options: ["Fission รวมตัว / Fusion แตกตัว", "Fission แตกตัว / Fusion รวมตัว", "เหมือนกันแต่ใช้ธาตุต่างกัน", "Fission เกิดในดวงอาทิตย์ / Fusion เกิดในโรงไฟฟ้า"],
        answer: 1
    },
    {
        id: 88,
        question: "คัมภีร์ 'อัลกุรอาน' ถูกประทานลงมาเป็นภาษาใด?",
        options: ["ภาษาฮีบรู", "ภาษาอูรดู", "ภาษาอาหรับ", "ภาษาเปอร์เซีย"],
        answer: 2
    },
    {
        id: 89,
        question: "ในตำนานกษัตริย์อาเธอร์ ดาบที่ดึงออกจากหินมีชื่อว่าอะไร?",
        options: ["Excalibur", "Caliburn (The Sword in the Stone)", "Durandal", "Gram"],
        answer: 1 // (Excalibur มักเป็นดาบที่ได้จาก Lady of the Lake ทีหลัง ในตำนานดั้งเดิม)
    },
    {
        id: 90,
        question: "ทฤษฎีจิตวิเคราะห์ 'Oedipus Complex' (ปมเอดิปัส) หมายถึงอะไร?",
        options: ["ลูกชายหลงรักแม่ เกลียดพ่อ", "ลูกสาวหลงรักพ่อ เกลียดแม่", "พี่น้องเกลียดกันเอง", "ความกลัวที่แคบ"],
        answer: 0
    },
    {
        id: 91,
        question: "เกาะใดใหญ่ที่สุดในประเทศไทย?",
        options: ["เกาะสมุย", "เกาะช้าง", "เกาะภูเก็ต", "เกาะลันตา"],
        answer: 2
    },
    {
        id: 92,
        question: "หน่วยวัดความเผ็ดของพริก เรียกว่าอะไร?",
        options: ["Richter Scale", "Scoville Scale", "Kelvin Scale", "Beaufort Scale"],
        answer: 1
    },
    {
        id: 93,
        question: "ปี 2008 วิกฤตสินเชื่อซับไพรม์ (Hamburger Crisis) เริ่มต้นจากสถาบันการเงินใดล้มละลาย?",
        options: ["Goldman Sachs", "Lehman Brothers", "J.P. Morgan", "AIG"],
        answer: 1
    },
    {
        id: 94,
        question: "ในทางฟิสิกส์ 'Second Law of Thermodynamics' เกี่ยวข้องกับปริมาณใดที่เพิ่มขึ้นเสมอในระบบปิด?",
        options: ["Energy (พลังงาน)", "Enthalpy (เอนทาลปี)", "Entropy (เอนโทรปี)", "Gravity (แรงโน้มถ่วง)"],
        answer: 2
    },
    {
        id: 95,
        question: "ใครคือประธานาธิบดีสหรัฐฯ คนเดียวที่ดำรงตำแหน่ง 4 สมัย?",
        options: ["George Washington", "Abraham Lincoln", "Franklin D. Roosevelt", "Theodore Roosevelt"],
        answer: 2
    },
    {
        id: 96,
        question: "ไวรัสคอมพิวเตอร์ชนิดใดที่เรียกค่าไถ่ข้อมูลของผู้ใช้?",
        options: ["Trojan", "Spyware", "Ransomware", "Worm"],
        answer: 2
    },
    {
        id: 97,
        question: "ใครเป็นผู้แต่งนวนิยายเรื่อง '1984'?",
        options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "H.G. Wells"],
        answer: 1
    },
    {
        id: 98,
        question: "ประเทศใดไม่มีทหาร (กองทัพ) อย่างเป็นทางการ?",
        options: ["สวิตเซอร์แลนด์", "คอสตาริกา", "ไอซ์แลนด์", "นิวซีแลนด์"],
        answer: 1 // (คอสตาริกายกเลิกกองทัพปี 1948)
    },
    {
        id: 99,
        question: "ในกระบวนการยุติธรรม 'Habeas Corpus' หมายถึงสิทธิ์ในเรื่องใด?",
        options: ["สิทธิ์ในการจ้างทนาย", "สิทธิ์ในการไม่ถูกคุมขังโดยมิชอบด้วยกฎหมาย", "สิทธิ์ในการเงียบ", "สิทธิ์ในการอุทธรณ์"],
        answer: 1
    },
    {
        id: 100,
        question: "หิน Rosetta Stone เป็นกุญแจสำคัญในการไขปริศนาภาษาใด?",
        options: ["อักษรคูนิฟอร์ม", "อักษรไฮเออโรกลีฟิก (อียิปต์โบราณ)", "อักษรมายา", "อักษรจีนโบราณ"],
        answer: 1
    },
    {
        id: 101,
        question: "ใครคือผู้ก่อตั้งราชวงศ์จักรี?",
        options: ["พระเจ้าตากสินมหาราช", "พระบาทสมเด็จพระพุทธยอดฟ้าจุฬาโลกมหาราช", "สมเด็จพระนเรศวรมหาราช", "พระบาทสมเด็จพระจุลจอมเกล้าเจ้าอยู่หัว"],
        answer: 1
    },
    {
        id: 102,
        question: "ทฤษฎี 'Black Swan' ของ Nassim Taleb หมายถึงเหตุการณ์แบบใด?",
        options: ["เหตุการณ์ที่คาดเดาได้ง่าย", "เหตุการณ์ที่มีโอกาสเกิดน้อยมาก แต่ส่งผลกระทบรุนแรงมหาศาล", "เหตุการณ์ที่ตลาดหุ้นตกต่ำ", "เหตุการณ์โรคระบาด"],
        answer: 1
    },
    {
        id: 103,
        question: "ในวรรณคดีขุนช้างขุนแผน ดาบฟ้าฟื้น ตีขึ้นจากโลหะอาถรรพ์กี่ชนิด?",
        options: ["5 ชนิด", "7 ชนิด", "9 ชนิด", "108 ชนิด"],
        answer: 1 // (บางตำราว่า 7 บางตำราว่ารวมเหล็กหลายชนิด แต่เลขมงคลคือ 7 ในบริบททั่วไป) *แก้: ตามกลอนคือเหล็กหลายชนิด แต่คำตอบที่นิยมตอบสอบมักอิงเลข 7 หรือการรวมมวลสาร
    },
    {
        id: 104,
        question: "ประเทศใดเป็นประเทศแรกที่ให้สิทธิผู้หญิงในการเลือกตั้ง?",
        options: ["สหรัฐอเมริกา", "อังกฤษ", "นิวซีแลนด์", "ฟินแลนด์"],
        answer: 2
    },
    {
        id: 105,
        question: "หน่วยงาน CERN ที่มีเครื่องเร่งอนุภาคขนาดใหญ่ (LHC) ตั้งอยู่ที่ชายแดนประเทศใด?",
        options: ["เยอรมนี - ฝรั่งเศส", "สวิตเซอร์แลนด์ - ฝรั่งเศส", "อิตาลี - สวิตเซอร์แลนด์", "ออสเตรีย - เยอรมนี"],
        answer: 1
    },
    {
        id: 106,
        question: "ในทางดนตรี 'Adagio' หมายถึงจังหวะแบบใด?",
        options: ["เร็วมาก", "เร็วปานกลาง", "ช้า", "ช้ามากและเศร้า"],
        answer: 2
    },
    {
        id: 107,
        question: "ใครคือผู้เขียน 'The Art of War' (ตำราพิชัยสงคราม)?",
        options: ["ขงจื๊อ", "เล่าจื๊อ", "ซุนวู", "จิ๋นซีฮ่องเต้"],
        answer: 2
    },
    {
        id: 108,
        question: "โรค 'Hemophilia' (เลือดไหลไม่หยุด) เป็นโรคทางพันธุกรรมที่ถ่ายทอดผ่านโครโมโซมใด?",
        options: ["โครโมโซม X", "โครโมโซม Y", "โครโมโซมคู่ที่ 21", "ไมโทคอนเดรีย"],
        answer: 0
    },
    {
        id: 109,
        question: "สถาปัตยกรรม 'Parthenon' ในกรีซ สร้างขึ้นเพื่อบูชาเทพองค์ใด?",
        options: ["Zeus", "Athena", "Poseidon", "Hera"],
        answer: 1
    },
    {
        id: 110,
        question: "ภาษาโปรแกรมมิ่งภาษาแรกของโลก (First High-Level Language) คือภาษาใด?",
        options: ["C", "Assembly", "Fortran", "Java"],
        answer: 2
    },
    {
        id: 111,
        question: "ในสามก๊ก ใครคือเจ้าของฉายา 'ฮกหลง' (มังกรหลับ)?",
        options: ["ขงเบ้ง", "บังทอง", "ชีซี", "สุมาอี้"],
        answer: 0
    },
    {
        id: 112,
        question: "ปรากฏการณ์ El Niño (เอลนีโญ) ส่งผลให้ภูมิภาคเอเชียตะวันออกเฉียงใต้เป็นอย่างไร?",
        options: ["ฝนตกหนัก น้ำท่วม", "อากาศหนาวเย็นจัด", "แห้งแล้ง ฝนทิ้งช่วง", "ไม่มีผลกระทบ"],
        answer: 2
    },
    {
        id: 113,
        question: "ใครคือศิลปินกลุ่ม Impressionism ที่ชอบวาดภาพ 'บัว' (Water Lilies)?",
        options: ["Claude Monet", "Edouard Manet", "Pierre-Auguste Renoir", "Edgar Degas"],
        answer: 0
    },
    {
        id: 114,
        question: "ธาตุ 'Au' ในตารางธาตุ คือธาตุอะไร?",
        options: ["เงิน (Silver)", "ทองแดง (Copper)", "ทองคำ (Gold)", "อลูมิเนียม (Aluminum)"],
        answer: 2
    },
    {
        id: 115,
        question: "ระบบทศนิยม (Decimal) ใช้ฐานเลขอะไร?",
        options: ["ฐาน 2", "ฐาน 8", "ฐาน 10", "ฐาน 16"],
        answer: 2
    },
    {
        id: 116,
        question: "ในวรรณกรรม Harry Potter ไม้กายสิทธิ์เอลเดอร์ (Elder Wand) เป็นหนึ่งในเครื่องรางยมทูตชิ้นใด?",
        options: ["ชิ้นที่ 1", "ชิ้นที่ 2", "ชิ้นที่ 3", "ไม่ใช่เครื่องรางยมทูต"],
        answer: 0 // (ไม้กายสิทธิ์, หินชุบวิญญาณ, ผ้าคลุมล่องหน)
    },
    {
        id: 117,
        question: "ประเทศใดมีพื้นที่มากที่สุดในทวีปแอฟริกา?",
        options: ["ซูดาน", "แอลจีเรีย", "คองโก", "ไนจีเรีย"],
        answer: 1
    },
    {
        id: 118,
        question: "ใครเป็นผู้คิดค้นหลอดไฟไส้คาร์บอนที่ใช้งานได้จริงเชิงพาณิชย์?",
        options: ["Nikola Tesla", "Thomas Edison", "Benjamin Franklin", "James Watt"],
        answer: 1
    },
    {
        id: 119,
        question: "ในทางเศรษฐศาสตร์ 'Opportunity Cost' หมายถึงอะไร?",
        options: ["ต้นทุนที่เป็นตัวเงิน", "มูลค่าของทางเลือกที่ดีที่สุดที่เสียไปจากการตัดสินใจเลือกอีกทางหนึ่ง", "ต้นทุนคงที่", "กำไรส่วนเกิน"],
        answer: 1
    },
    {
        id: 120,
        question: "สัตว์เลี้ยงลูกด้วยนมชนิดเดียวที่บินได้คืออะไร?",
        options: ["กระรอกบิน", "ค้างคาว", "นกกีวี่", "ตุ่นปากเป็ด"],
        answer: 1
    },
    {
        id: 121,
        question: "สงครามครูเสดมีจุดประสงค์หลักเพื่อแย่งชิงดินแดนศักดิ์สิทธิ์ (Holy Land) คือเมืองใด?",
        options: ["โรม", "เมกกะ", "เยรูซาเลม", "คอนสแตนติโนเปิล"],
        answer: 2
    },
    {
        id: 122,
        question: "ในร่างกายมนุษย์ กระดูกส่วนใดมีความยาวมากที่สุด?",
        options: ["กระดูกสันหลัง", "กระดูกต้นขา (Femur)", "กระดูกหน้าแข้ง", "กระดูกต้นแขน"],
        answer: 1
    },
    {
        id: 123,
        question: "ใครคือผู้แต่งเพลงชาติไทย (ทำนอง)?",
        options: ["พระเจนดุริยางค์", "หลวงสารานุประพันธ์", "กรมหลวงชุมพรฯ", "ครูเอื้อ สุนทรสนาน"],
        answer: 0
    },
    {
        id: 124,
        question: "คำว่า 'Democracy' (ประชาธิปไตย) มีรากศัพท์มาจากภาษาอะไร?",
        options: ["ละติน", "กรีก", "ฝรั่งเศส", "เยอรมัน"],
        answer: 1
    },
    {
        id: 125,
        question: "ในระบบ SI Unit หน่วยวัดอุณหภูมิที่เป็นมาตรฐานคืออะไร?",
        options: ["Celsius", "Fahrenheit", "Kelvin", "Rankine"],
        answer: 2
    },
    {
        id: 126,
        question: "วรรณคดีเรื่อง 'มหาเวสสันดรชาดก' กัณฑ์ใดเป็นกัณฑ์สุดท้าย?",
        options: ["กัณฑ์ทศพร", "กัณฑ์มัทรี", "กัณฑ์ฉกษัตริย์", "กัณฑ์นครกัณฑ์"],
        answer: 3
    },
    {
        id: 127,
        question: "ใครคือจิตรกรผู้วาดภาพ 'Mona Lisa'?",
        options: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Donatello"],
        answer: 2
    },
    {
        id: 128,
        question: "ประเทศใดได้ชื่อว่าเป็น 'ดินแดนแห่งรอยยิ้ม' (Land of Smiles)?",
        options: ["อินโดนีเซีย", "ฟิลิปปินส์", "ไทย", "เวียดนาม"],
        answer: 2
    },
    {
        id: 129,
        question: "ทฤษฎี 'Big Bang' เชื่อว่าเอกภพถือกำเนิดขึ้นเมื่อประมาณกี่ปีมาแล้ว?",
        options: ["4,500 ล้านปี", "13,800 ล้านปี", "100 ล้านปี", "1 ล้านล้านปี"],
        answer: 1
    },
    {
        id: 130,
        question: "ในคอมพิวเตอร์ 1 Byte มีกี่ Bit?",
        options: ["4", "8", "16", "32"],
        answer: 1
    },
    {
        id: 131,
        question: "อารยธรรมเมโสโปเตเมีย กำเนิดขึ้นในลุ่มแม่น้ำใด?",
        options: ["แม่น้ำไนล์", "แม่น้ำสินธุ", "แม่น้ำฮวงโห", "แม่น้ำไทกริส-ยูเฟรทีส"],
        answer: 3
    },
    {
        id: 132,
        question: "ใครคือนายกรัฐมนตรีหญิงคนแรกของอังกฤษ (The Iron Lady)?",
        options: ["Theresa May", "Margaret Thatcher", "Queen Elizabeth II", "Angela Merkel"],
        answer: 1
    },
    {
        id: 133,
        question: "สัตว์ชนิดใดมีหัวใจ 3 ดวง?",
        options: ["ปลาหมึกยักษ์", "วาฬสีน้ำเงิน", "ช้าง", "ม้าน้ำ"],
        answer: 0
    },
    {
        id: 134,
        question: "ก๊าซชนิดใดที่พืชใช้ในการสังเคราะห์แสง?",
        options: ["ออกซิเจน", "คาร์บอนไดออกไซด์", "ไนโตรเจน", "ฮีเลียม"],
        answer: 1
    },
    {
        id: 135,
        question: "ในเทพนิยายกรีก กล่องที่บรรจุความชั่วร้ายทุกอย่างของโลกเรียกว่าอะไร?",
        options: ["Pandora's Box", "Ark of the Covenant", "Trojan Horse", "Gordian Knot"],
        answer: 0
    },
    {
        id: 136,
        question: "ใครเป็นผู้ค้นพบทวีปอเมริกาในปี 1492?",
        options: ["Vasco da Gama", "Ferdinand Magellan", "Christopher Columbus", "Marco Polo"],
        answer: 2
    },
    {
        id: 137,
        question: "ในทางเคมี pH 7 หมายถึงสภาวะใด?",
        options: ["กรดแก่", "เบสแก่", "เป็นกลาง", "เป็นพิษ"],
        answer: 2
    },
    {
        id: 138,
        question: "เครื่องดนตรี 'Saxophone' จัดอยู่ในประเภทใด?",
        options: ["เครื่องลมทองเหลือง (Brass)", "เครื่องลมไม้ (Woodwind)", "เครื่องสาย", "เครื่องกระทบ"],
        answer: 1 // (ทำจากโลหะแต่มีลิ้น จึงเป็น Woodwind)
    },
    {
        id: 139,
        question: "ประเทศใดมีประชากรมากที่สุดในโลก (ข้อมูลปี 2023-2024)?",
        options: ["จีน", "อินเดีย", "สหรัฐอเมริกา", "อินโดนีเซีย"],
        answer: 1
    },
    {
        id: 140,
        question: "คำว่า 'CPU' ย่อมาจากอะไร?",
        options: ["Central Processing Unit", "Computer Personal Unit", "Central Power Utility", "Core Processing Unit"],
        answer: 0
    },
    {
        id: 141,
        question: "ในประวัติศาสตร์ไทย เสียกรุงศรีอยุธยาครั้งที่ 2 ในปี พ.ศ. ใด?",
        options: ["2112", "2310", "2325", "2475"],
        answer: 1
    },
    {
        id: 142,
        question: "ใครคือจิตรกรผู้ตัดหูตัวเอง?",
        options: ["Pablo Picasso", "Vincent van Gogh", "Salvador Dalí", "Rembrandt"],
        answer: 1
    },
    {
        id: 143,
        question: "ดาวเทียมดวงแรกของโลกที่โซเวียตส่งขึ้นสู่อวกาศชื่อว่าอะไร?",
        options: ["Apollo 11", "Sputnik 1", "Voyager", "Hubble"],
        answer: 1
    },
    {
        id: 144,
        question: "ในทางดนตรี เครื่องหมาย '#' (Sharp) หมายถึงอะไร?",
        options: ["ลดระดับเสียงลงครึ่งเสียง", "เพิ่มระดับเสียงขึ้นครึ่งเสียง", "หยุดเล่นชั่วคราว", "เล่นให้ดังขึ้น"],
        answer: 1
    },
    {
        id: 145,
        question: "ใครเป็นผู้ประดิษฐ์เครื่องบินสำเร็จเป็นครั้งแรกของโลก?",
        options: ["พี่น้องตระกูลไรต์", "กาลิเลโอ", "เลโอนาร์โด ดา วินชี", "ไอแซก นิวตัน"],
        answer: 0
    },
    {
        id: 146,
        question: "เมืองหลวงของประเทศออสเตรเลียคือเมืองใด?",
        options: ["ซิดนีย์", "เมลเบิร์น", "แคนเบอร์รา", "เพิร์ท"],
        answer: 2
    },
    {
        id: 147,
        question: "ในสามก๊ก ใครคือพี่น้องร่วมสาบานของเล่าปี่?",
        options: ["ขงเบ้ง กับ จูล่ง", "กวนอู กับ เตียวหุย", "โจโฉ กับ ซุนกวน", "ลิโป้ กับ ตั๋งโต๊ะ"],
        answer: 1
    },
    {
        id: 148,
        question: "ค่า Pi (π) มีค่าประมาณเท่าไหร่?",
        options: ["3.14", "1.618", "9.81", "2.71"],
        answer: 0
    },
    {
        id: 149,
        question: "ธนบัตรฉบับละ 1,000 บาทของไทย ปัจจุบันมีภาพเขื่อนอะไรอยู่ด้านหลัง?",
        options: ["เขื่อนภูมิพล", "เขื่อนสิริกิติ์", "เขื่อนป่าสักชลสิทธิ์", "เขื่อนอุบลรัตน์"],
        answer: 2 // (แบบ 16: เขื่อนป่าสักฯ คู่กับ ร.9, แบบ 17: เป็นภาพ ร.10 คู่กับ ร.9) *หมายเหตุ: ถ้าเป็นแบบล่าสุด (17) จะเป็นภาพพระราชกรณียกิจ แต่คำถามนี้อิงความรู้ทั่วไปที่มักถามถึง landmark
    },
    {
        id: 150,
        question: "ใครเป็นผู้ประกาศเลิกทาสในประเทศไทย?",
        options: ["รัชกาลที่ 1", "รัชกาลที่ 3", "รัชกาลที่ 5", "รัชกาลที่ 9"],
        answer: 2
    },
	
	
	// --- PART 4: ชุดที่ 3 (ข้อ 151-250) ---
    {
        id: 151,
        question: "สำนักงานใหญ่ขององค์การนาโต (NATO) ตั้งอยู่ที่เมืองใด?",
        options: ["นิวยอร์ก", "เจนีวา", "บรัสเซลส์", "ปารีส"],
        answer: 2
    },
    {
        id: 152,
        question: "วลีภาษาละติน 'Cogito, ergo sum' (ฉันคิด ฉันจึงมีอยู่) เป็นคำกล่าวของนักปรัชญาท่านใด?",
        options: ["René Descartes", "Plato", "Aristotle", "Socrates"],
        answer: 0
    },
    {
        id: 153,
        question: "สตรีคนแรกที่ขึ้นสู่อวกาศคือใคร?",
        options: ["Sally Ride", "Valentina Tereshkova", "Yuri Gagarin", "Amelia Earhart"],
        answer: 1
    },
    {
        id: 154,
        question: "ดาวหางฮัลเลย์ (Halley's Comet) จะโคจรมาให้เห็นใกล้โลกทุกๆ กี่ปี?",
        options: ["50 ปี", "75-76 ปี", "100 ปี", "500 ปี"],
        answer: 1
    },
    {
        id: 155,
        question: "ผู้เขียนนวนิยายเรื่อง 'To Kill a Mockingbird' คือใคร?",
        options: ["Harper Lee", "Mark Twain", "Ernest Hemingway", "J.K. Rowling"],
        answer: 0
    },
    {
        id: 156,
        question: "ประเทศที่มีขนาดเล็กที่สุดในโลกคือประเทศใด?",
        options: ["โมนาโก", "มัลดีฟส์", "นครรัฐวาติกัน", "สิงคโปร์"],
        answer: 2
    },
    {
        id: 157,
        question: "ชั้นบรรยากาศที่มี 'โอโซน' (Ozone Layer) หนาแน่นที่สุด คือชั้นใด?",
        options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
        answer: 1
    },
    {
        id: 158,
        question: "ใครเป็นผู้กล่าวประโยค 'Veni, Vidi, Vici' (ข้ามา ข้าเห็น ข้าชนะ)?",
        options: ["Julius Caesar", "Alexander the Great", "Napoleon Bonaparte", "Genghis Khan"],
        answer: 0
    },
    {
        id: 159,
        question: "สกุลเงินของประเทศรัสเซีย คืออะไร?",
        options: ["Euro", "Dollar", "Ruble", "Baht"],
        answer: 2
    },
    {
        id: 160,
        question: "โครโมโซมของมนุษย์ปกติมีกี่คู่?",
        options: ["20 คู่", "21 คู่", "23 คู่", "46 คู่"],
        answer: 2
    },
    {
        id: 161,
        question: "แม่น้ำที่ยาวที่สุดในโลก (ตามข้อมูลปัจจุบันที่เป็นที่ถกเถียง แต่มักยึดแม่น้ำนี้เป็นหลัก) คือ?",
        options: ["แม่น้ำโขง", "แม่น้ำอเมซอน", "แม่น้ำไนล์", "แม่น้ำแยงซีเกียง"],
        answer: 2 // (บางตำราให้อเมซอน แต่ตำราเรียนส่วนใหญ่ยังให้ไนล์)
    },
    {
        id: 162,
        question: "ในตำนานนอร์ส (Norse Mythology) ค้อนของเทพเจ้าธอร์ มีชื่อว่าอะไร?",
        options: ["Mjölnir", "Gungnir", "Stormbreaker", "Aegis"],
        answer: 0
    },
    {
        id: 163,
        question: "ใครคือผู้ก่อตั้งแบรนด์รถยนต์ Ford และริเริ่มระบบสายพานการผลิต?",
        options: ["Henry Ford", "Karl Benz", "Elon Musk", "Enzo Ferrari"],
        answer: 0
    },
    {
        id: 164,
        question: "เกาะกรีนแลนด์ (Greenland) อยู่ภายใต้การปกครองของประเทศใด?",
        options: ["สหรัฐอเมริกา", "แคนาดา", "เดนมาร์ก", "นอร์เวย์"],
        answer: 2
    },
    {
        id: 165,
        question: "สัตว์ประจำชาติของประเทศออสเตรเลีย คือสัตว์ชนิดใด (คู่กับนกอีมู)?",
        options: ["โคอาล่า", "จิงโจ้", "ตุ่นปากเป็ด", "วอมแบท"],
        answer: 1
    },
    {
        id: 166,
        question: "ภาษาทางการของประเทศบราซิล คือภาษาอะไร?",
        options: ["สเปน", "อังกฤษ", "โปรตุเกส", "ฝรั่งเศส"],
        answer: 2
    },
    {
        id: 167,
        question: "ใครคือศิลปินเจ้าของฉายา 'ราชาแห่งเพลงป็อป' (King of Pop)?",
        options: ["Elvis Presley", "Michael Jackson", "Prince", "Freddie Mercury"],
        answer: 1
    },
    {
        id: 168,
        question: "ในร่างกายมนุษย์ 'ตับ' จัดเป็นอวัยวะในระบบใด?",
        options: ["ระบบย่อยอาหาร", "ระบบหายใจ", "ระบบประสาท", "ระบบสืบพันธุ์"],
        answer: 0
    },
    {
        id: 169,
        question: "กีฬาโอลิมปิกสมัยใหม่ครั้งแรก จัดขึ้นที่เมืองใด ในปี 1896?",
        options: ["ปารีส", "ลอนดอน", "เอเธนส์", "โรม"],
        answer: 2
    },
    {
        id: 170,
        question: "บริษัท Apple ก่อตั้งโดย Steve Jobs และใครอีกคนที่มีชื่อหน้าว่า Steve เหมือนกัน?",
        options: ["Steve Ballmer", "Steve Wozniak", "Steve Carell", "Stephen Hawking"],
        answer: 1
    },
    {
        id: 171,
        question: "ทัชมาฮาล (Taj Mahal) สร้างขึ้นเพื่อเป็นอนุสรณ์แห่งความรักให้ใคร?",
        options: ["พระนางมุมตัส มาฮาล", "พระนางซูสีไทเฮา", "พระนางคลีโอพัตรา", "พระนางวิกตอเรีย"],
        answer: 0
    },
    {
        id: 172,
        question: "ดาวเคราะห์ดวงใดในระบบสุริยะ ที่มีวงแหวนเห็นชัดเจนที่สุด?",
        options: ["ดาวพฤหัสบดี", "ดาวเสาร์", "ดาวยูเรนัส", "ดาวเนปจูน"],
        answer: 1
    },
    {
        id: 173,
        question: "ใครคือผู้เขียนมหากาพย์ 'Harry Potter'?",
        options: ["J.R.R. Tolkien", "George R.R. Martin", "J.K. Rowling", "Stephen King"],
        answer: 2
    },
    {
        id: 174,
        question: "ในตารางธาตุ สัญลักษณ์ 'Fe' หมายถึงธาตุใด?",
        options: ["เหล็ก (Iron)", "ฟลูออรีน (Fluorine)", "ทองคำ (Gold)", "ตะกั่ว (Lead)"],
        answer: 0
    },
    {
        id: 175,
        question: "ประเทศใดมีฉายาว่า 'ดินแดนอาทิตย์อุทัย'?",
        options: ["จีน", "เกาหลีใต้", "ญี่ปุ่น", "นิวซีแลนด์"],
        answer: 2
    },
    {
        id: 176,
        question: "สงครามโลกครั้งที่ 2 เริ่มต้นขึ้นเมื่อเยอรมนีบุกประเทศใด?",
        options: ["ฝรั่งเศส", "โปแลนด์", "รัสเซีย", "อังกฤษ"],
        answer: 1
    },
    {
        id: 177,
        question: "ใครเป็นผู้ค้นพบทฤษฎีแรงโน้มถ่วง (Gravity)?",
        options: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Nikola Tesla"],
        answer: 1
    },
    {
        id: 178,
        question: "เมืองหลวงของประเทศแคนาดา คือเมืองใด?",
        options: ["โทรอนโต", "แวนคูเวอร์", "ออตตาวา", "มอนทรีออล"],
        answer: 2
    },
    {
        id: 179,
        question: "สัตว์ชนิดใดวิ่งเร็วที่สุดในโลก (บนบก)?",
        options: ["สิงโต", "เสือชีตาห์", "ม้า", "ละมั่ง"],
        answer: 1
    },
    {
        id: 180,
        question: "ใครคือประธานาธิบดีคนแรกของสหรัฐอเมริกา?",
        options: ["Abraham Lincoln", "Thomas Jefferson", "George Washington", "John F. Kennedy"],
        answer: 2
    },
    {
        id: 181,
        question: "ในเทพปกรณัมกรีก เทพเจ้าสายฟ้าและราชาแห่งเทพคือใคร?",
        options: ["Zeus", "Poseidon", "Hades", "Apollo"],
        answer: 0
    },
    {
        id: 182,
        question: "หอไอเฟล (Eiffel Tower) ตั้งอยู่ที่เมืองใด?",
        options: ["ลอนดอน", "เบอร์ลิน", "ปารีส", "มาดริด"],
        answer: 2
    },
    {
        id: 183,
        question: "กระดาษชนิดแรกของโลก ประดิษฐ์ขึ้นโดยชาติใด?",
        options: ["อียิปต์ (ปาปิรุส)", "จีน", "กรีก", "โรมัน"],
        answer: 1 // (ปาปิรุสถือเป็นวัสดุเขียน แต่กระดาษจริงเริ่มที่จีนโดยไช่หลุน)
    },
    {
        id: 184,
        question: "คำว่า 'WWW' ย่อมาจากอะไร?",
        options: ["World Wide Web", "World Web Wide", "Web World Wide", "Wide World Web"],
        answer: 0
    },
    {
        id: 185,
        question: "ใครคือผู้ก่อตั้งศาสนาพุทธ?",
        options: ["พระเยซู", "พระอัลเลาะห์", "พระพุทธเจ้า (เจ้าชายสิดถัตถะ)", "พระพรหม"],
        answer: 2
    },
    {
        id: 186,
        question: "โลมา จัดเป็นสัตว์ประเภทใด?",
        options: ["ปลา", "สัตว์เลี้ยงลูกด้วยนม", "สัตว์เลื้อยคลาน", "สัตว์ครึ่งบกครึ่งน้ำ"],
        answer: 1
    },
    {
        id: 187,
        question: "ประเทศใดที่มีรูปร่างคล้าย 'รองเท้าบูท'?",
        options: ["ฝรั่งเศส", "สเปน", "อิตาลี", "กรีซ"],
        answer: 2
    },
    {
        id: 188,
        question: "ใครเป็นผู้วาดภาพ 'Starry Night'?",
        options: ["Vincent van Gogh", "Pablo Picasso", "Claude Monet", "Leonardo da Vinci"],
        answer: 0
    },
    {
        id: 189,
        question: "ในคอมพิวเตอร์ ปุ่มลัด 'Ctrl + C' ใช้ทำอะไร?",
        options: ["วาง (Paste)", "คัดลอก (Copy)", "ตัด (Cut)", "บันทึก (Save)"],
        answer: 1
    },
    {
        id: 190,
        question: "จังหวัดใดของไทย อยู่เหนือสุดของประเทศ?",
        options: ["เชียงใหม่", "เชียงราย", "แม่ฮ่องสอน", "น่าน"],
        answer: 1
    },
    {
        id: 191,
        question: "ทวีปใดที่มีขนาดใหญ่ที่สุดในโลก?",
        options: ["แอฟริกา", "อเมริกาเหนือ", "เอเชีย", "ยุโรป"],
        answer: 2
    },
    {
        id: 192,
        question: "ใครเป็นผู้ประดิษฐ์โทรศัพท์คนแรก?",
        options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Guglielmo Marconi"],
        answer: 1
    },
    {
        id: 193,
        question: "ปลาฉลามวาฬ (Whale Shark) กินอะไรเป็นอาหารหลัก?",
        options: ["ปลาขนาดใหญ่", "แพลงก์ตอน", "สาหร่าย", "แมวน้ำ"],
        answer: 1
    },
    {
        id: 194,
        question: "วันคริสต์มาส ตรงกับวันที่เท่าไหร่?",
        options: ["24 ธันวาคม", "25 ธันวาคม", "31 ธันวาคม", "1 มกราคม"],
        answer: 1
    },
    {
        id: 195,
        question: "ใครคือผู้กำกับภาพยนตร์เรื่อง 'Titanic' และ 'Avatar'?",
        options: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "Quentin Tarantino"],
        answer: 1
    },
    {
        id: 196,
        question: "ธงชาติไทย มีกี่สี?",
        options: ["2 สี", "3 สี", "4 สี", "5 สี"],
        answer: 1 // (แดง ขาว น้ำเงิน)
    },
    {
        id: 197,
        question: "หน่วยวัดความดันไฟฟ้า คืออะไร?",
        options: ["Watt (วัตต์)", "Ampere (แอมแปร์)", "Volt (โวลต์)", "Ohm (โอห์ม)"],
        answer: 2
    },
    {
        id: 198,
        question: "ภูเขาไฟฟูจิ ตั้งอยู่ในประเทศใด?",
        options: ["จีน", "ญี่ปุ่น", "เกาหลีใต้", "อินโดนีเซีย"],
        answer: 1
    },
    {
        id: 199,
        question: "ใครเป็นคนแรกที่เหยียบดวงจันทร์?",
        options: ["Buzz Aldrin", "Neil Armstrong", "Michael Collins", "Yuri Gagarin"],
        answer: 1
    },
    {
        id: 200,
        question: "เดือนกุมภาพันธ์ปกติมีกี่วัน?",
        options: ["28 วัน", "29 วัน", "30 วัน", "31 วัน"],
        answer: 0
    },
    {
        id: 201,
        question: "สัตว์ชนิดใดเป็นพาหะนำโรคไข้เลือดออก?",
        options: ["แมลงวัน", "ยุงลาย", "หนู", "เห็บ"],
        answer: 1
    },
    {
        id: 202,
        question: "ในวรรณคดีเรื่อง 'พระอภัยมณี' นางผีเสื้อสมุทรลักพาตัวพระอภัยมณีไปไว้ที่ไหน?",
        options: ["เกาะแก้วพิสดาร", "ถ้ำนางพันธุรัตน์", "ถ้ำก้นทะเล", "เมืองลังกา"],
        answer: 2
    },
    {
        id: 203,
        question: "Facebook เปลี่ยนชื่อบริษัทแม่เป็นอะไร?",
        options: ["Alphabet", "Meta", "X", "Amazon"],
        answer: 1
    },
    {
        id: 204,
        question: "ธาตุ 'O' คือสัญลักษณ์ของก๊าซอะไร?",
        options: ["Oxygen", "Ozone", "Osmium", "Oxide"],
        answer: 0
    },
    {
        id: 205,
        question: "ใครคือวีรบุรุษผู้กอบกู้เอกราชของไทยจากการเสียกรุงครั้งที่ 1?",
        options: ["สมเด็จพระนเรศวรมหาราช", "สมเด็จพระเจ้าตากสินมหาราช", "พ่อขุนรามคำแหง", "สมเด็จพระนารายณ์"],
        answer: 0
    },
    {
        id: 206,
        question: "คลองที่เชื่อมมหาสมุทรแปซิฟิกกับมหาสมุทรแอตแลนติก คือคลองใด?",
        options: ["คลองสุเอซ", "คลองปานามา", "คลองคอคอดกระ", "คลองแกรนด์"],
        answer: 1
    },
    {
        id: 207,
        question: "รางวัลโนเบลสาขาสันติภาพ มอบที่ประเทศใด (ต่างจากสาขาอื่น)?",
        options: ["สวีเดน", "นอร์เวย์", "สวิตเซอร์แลนด์", "ฝรั่งเศส"],
        answer: 1 // (ออสโล นอร์เวย์, สาขาอื่นมอบที่สตอกโฮล์ม สวีเดน)
    },
    {
        id: 208,
        question: "ประเทศใดเป็นต้นกำเนิดของกีฬาเทควันโด?",
        options: ["จีน", "ญี่ปุ่น", "เกาหลีใต้", "ไทย"],
        answer: 2
    },
    {
        id: 209,
        question: "ในร่างกายมนุษย์ มีปอดกี่ข้าง?",
        options: ["1 ข้าง", "2 ข้าง", "3 ข้าง", "4 ข้าง"],
        answer: 1
    },
    {
        id: 210,
        question: "ใครคือผู้แต่งเพลง 'Fur Elise'?",
        options: ["Mozart", "Beethoven", "Bach", "Chopin"],
        answer: 1
    },
    {
        id: 211,
        question: "คำว่า 'Sushi' (ซูชิ) หมายถึงอาหารประเภทใด?",
        options: ["ปลาดิบ", "ข้าวปั้นผสมน้ำส้มสายชู", "สาหร่ายห่อข้าว", "แกงกะหรี่"],
        answer: 1
    },
    {
        id: 212,
        question: "แมงมุม มีขากี่ขา?",
        options: ["6 ขา", "8 ขา", "10 ขา", "12 ขา"],
        answer: 1
    },
    {
        id: 213,
        question: "ดาวดวงใดได้ชื่อว่าเป็น 'ฝาแฝดของโลก'?",
        options: ["ดาวอังคาร", "ดาวศุกร์", "ดาวพุธ", "ดวงจันทร์"],
        answer: 1
    },
    {
        id: 214,
        question: "ใครเป็นคนค้นพบทวีปอเมริกา (อย่างเป็นทางการในประวัติศาสตร์ตะวันตก)?",
        options: ["Christopher Columbus", "Amerigo Vespucci", "Leif Erikson", "James Cook"],
        answer: 0
    },
    {
        id: 215,
        question: "สกุลเงินของกลุ่มสหภาพยุโรป คือ?",
        options: ["Pound", "Franc", "Euro", "Mark"],
        answer: 2
    },
    {
        id: 216,
        question: "สัตว์ชนิดใดคอถูดยาวที่สุดในโลก?",
        options: ["ช้าง", "ยีราฟ", "อูฐ", "นกกระจอกเทศ"],
        answer: 1
    },
    {
        id: 217,
        question: "ในทางฟิสิกส์ E=mc^2 ตัว c หมายถึงอะไร?",
        options: ["พลังงาน", "มวล", "ความเร็วแสง", "ความร้อน"],
        answer: 2
    },
    {
        id: 218,
        question: "ใครคือประธานาธิบดีสหรัฐฯ ที่ประกาศเลิกทาส?",
        options: ["George Washington", "Abraham Lincoln", "Thomas Jefferson", "Andrew Jackson"],
        answer: 1
    },
    {
        id: 219,
        question: "ประเทศใดเป็นเจ้าภาพฟุตบอลโลก 2022?",
        options: ["รัสเซีย", "บราซิล", "กาตาร์", "ฝรั่งเศส"],
        answer: 2
    },
    {
        id: 220,
        question: "น้ำ (H2O) ประกอบด้วยธาตุอะไรบ้าง?",
        options: ["ไฮโดรเจน 2 อะตอม + ออกซิเจน 1 อะตอม", "ไฮโดรเจน 1 + ออกซิเจน 2", "ฮีเลียม 2 + ออกซิเจน 1", "ไฮโดรเจน 2 + ไนโตรเจน 1"],
        answer: 0
    },
    {
        id: 221,
        question: "ทะเลสาบน้ำจืดที่ใหญ่ที่สุดในโลก (โดยพื้นที่ผิว) คือ?",
        options: ["ทะเลสาบสุพีเรีย", "ทะเลสาบวิกตอเรีย", "ทะเลสาบไบคาล", "ทะเลสาบมิชิแกน"],
        answer: 0
    },
    {
        id: 222,
        question: "ใครเป็นผู้ประดิษฐ์เครื่องพิมพ์คนแรก (แท่นพิมพ์)?",
        options: ["Johannes Gutenberg", "Isaac Newton", "Martin Luther", "Leonardo da Vinci"],
        answer: 0
    },
    {
        id: 223,
        question: "ในกีฬาฟุตบอล ผู้เล่นในสนามฝั่งละกี่คน?",
        options: ["9 คน", "10 คน", "11 คน", "12 คน"],
        answer: 2
    },
    {
        id: 224,
        question: "กรุงโรม เป็นเมืองหลวงของประเทศใด?",
        options: ["กรีซ", "อิตาลี", "สเปน", "ฝรั่งเศส"],
        answer: 1
    },
    {
        id: 225,
        question: "ไดโนเสาร์สูญพันธุ์เมื่อประมาณกี่ล้านปีก่อน?",
        options: ["65 ล้านปี", "100 ล้านปี", "10 ล้านปี", "1 ล้านปี"],
        answer: 0
    },
    {
        id: 226,
        question: "ใครคือผู้ก่อตั้งบริษัท Microsoft?",
        options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Jeff Bezos"],
        answer: 1
    },
    {
        id: 227,
        question: "สีของธงสหประชาชาติ (UN) คือสีอะไร?",
        options: ["ขาว-แดง", "ฟ้า-ขาว", "เขียว-ขาว", "เหลือง-ดำ"],
        answer: 1
    },
    {
        id: 228,
        question: "เครื่องดนตรี 'เปียโน' มีคีย์สีอะไรบ้าง?",
        options: ["ขาว-ดำ", "แดง-ขาว", "ทอง-เงิน", "น้ำตาล-ดำ"],
        answer: 0
    },
    {
        id: 229,
        question: "ประเทศใดที่มีประชากรนับถือศาสนาอิสลามมากที่สุดในโลก?",
        options: ["ซาอุดีอาระเบีย", "อิหร่าน", "อินโดนีเซีย", "ปากีสถาน"],
        answer: 2
    },
    {
        id: 230,
        question: "ในรามเกียรติ์ หนุมานเป็นลูกของใคร?",
        options: ["พระพาย", "พระอินทร์", "พระอิศวร", "พระอาทิตย์"],
        answer: 0
    },
    {
        id: 231,
        question: "หน่วยความจำ RAM ย่อมาจากอะไร?",
        options: ["Read Access Memory", "Random Access Memory", "Run All Memory", "Real Access Memory"],
        answer: 1
    },
    {
        id: 232,
        question: "ใครวาดภาพ 'The Last Supper' (อาหารค่ำมื้อสุดท้าย)?",
        options: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Donatello"],
        answer: 0
    },
    {
        id: 233,
        question: "สัตว์ชนิดใดนอนหลับโดยลืมตา?",
        options: ["ม้า", "ปลา", "นกฮูก", "งู"],
        answer: 1 // (ปลาไม่มีเปลือกตา)
    },
    {
        id: 234,
        question: "ประเทศใดเป็นต้นกำเนิดของ 'Pizza'?",
        options: ["สหรัฐอเมริกา", "อิตาลี", "ฝรั่งเศส", "ตุรกี"],
        answer: 1
    },
    {
        id: 235,
        question: "แอปพลิเคชัน TikTok มาจากประเทศใด?",
        options: ["สหรัฐอเมริกา", "เกาหลีใต้", "จีน", "ญี่ปุ่น"],
        answer: 2
    },
    {
        id: 236,
        question: "ใครคือผู้แต่งเพลง 'สรรเสริญพระบารมี' (ทำนอง)?",
        options: ["สมเด็จฯ เจ้าฟ้ากรมพระยานริศรานุวัดติวงศ์", "พระเจนดุริยางค์", "ปโยตร์ ชูรอฟสกี", "ครูเอื้อ สุนทรสนาน"],
        answer: 2 // (นักประพันธ์ชาวรัสเซีย)
    },
    {
        id: 237,
        question: "ภูเขาที่สูงที่สุดในโลก (เหนือระดับน้ำทะเล) คือ?",
        options: ["K2", "Everest", "Kilimanjaro", "Fuji"],
        answer: 1
    },
    {
        id: 238,
        question: "ในตำนานกรีก 'Medusa' มีเส้นผมเป็นอะไร?",
        options: ["ไฟ", "งู", "หนอน", "เถาวัลย์"],
        answer: 1
    },
    {
        id: 239,
        question: "ธนบัตร 20 บาทของไทย เป็นภาพกษัตริย์พระองค์ใด (แบบปัจจุบัน)?",
        options: ["รัชกาลที่ 5", "รัชกาลที่ 9", "รัชกาลที่ 10", "พ่อขุนรามคำแหง"],
        answer: 2
    },
    {
        id: 240,
        question: "สัตว์เลี้ยงลูกด้วยนมชนิดใดวางไข่?",
        options: ["ตุ่นปากเป็ด", "เม่น", "นาก", "พะยูน"],
        answer: 0
    },
    {
        id: 241,
        question: "ใครเป็นผู้ค้นพบทวีปออสเตรเลีย (กัปตันเรือ)?",
        options: ["James Cook", "Vasco da Gama", "Abel Tasman", "Ferdinand Magellan"],
        answer: 0
    },
    {
        id: 242,
        question: "กาแล็กซีทางช้างเผือก (Milky Way) เป็นกาแล็กซีรูปทรงใด?",
        options: ["ทรงกลม", "ทรงรี", "ก้นหอย (Spiral)", "ไร้รูปทรง"],
        answer: 2
    },
    {
        id: 243,
        question: "ในนิทาน 'สโนว์ไวท์' มีคนแคระกี่คน?",
        options: ["5 คน", "7 คน", "9 คน", "12 คน"],
        answer: 1
    },
    {
        id: 244,
        question: "ประเทศใดได้ชื่อว่าเป็น 'หลังคาโลก'?",
        options: ["เนปาล", "ทิเบต", "ภูฏาน", "สวิตเซอร์แลนด์"],
        answer: 1
    },
    {
        id: 245,
        question: "ใครเป็นผู้คิดค้นระเบิดไดนาไมต์ (และก่อตั้งรางวัลโนเบล)?",
        options: ["Alfred Nobel", "Albert Einstein", "Marie Curie", "Oppenheimer"],
        answer: 0
    },
    {
        id: 246,
        question: "ในวงดนตรี 'The Beatles' มีสมาชิกกี่คน?",
        options: ["3 คน", "4 คน", "5 คน", "6 คน"],
        answer: 1
    },
    {
        id: 247,
        question: "โลหะชนิดใดนำไฟฟ้าได้ดีที่สุด?",
        options: ["ทองคำ", "ทองแดง", "เงิน", "อลูมิเนียม"],
        answer: 2
    },
    {
        id: 248,
        question: "ใครคือผู้เขียนการ์ตูน 'Dragon Ball'?",
        options: ["Eiichiro Oda", "Akira Toriyama", "Masashi Kishimoto", "Osamu Tezuka"],
        answer: 1
    },
    {
        id: 249,
        question: "ปีอธิกสุรทิน (Leap Year) มีกี่วัน?",
        options: ["364 วัน", "365 วัน", "366 วัน", "367 วัน"],
        answer: 2
    },
    {
        id: 250,
        question: "คำว่า 'Karaoke' มาจากภาษาอะไร?",
        options: ["จีน", "เกาหลี", "ญี่ปุ่น", "ไทย"],
        answer: 2
    },
	
	
	// --- PART 5: ชุดสุดท้าย (ข้อ 251-300) ---
    {
        id: 251,
        question: "โปรแกรมเมอร์คนแรกของโลก (First Computer Programmer) คือใคร?",
        options: ["Alan Turing", "Charles Babbage", "Ada Lovelace", "Grace Hopper"],
        answer: 2
    },
    {
        id: 252,
        question: "ในทางเคมี ธาตุ 'W' คือสัญลักษณ์ของธาตุใด?",
        options: ["Tungsten", "Wolfram", "White Gold", "ถูกทั้งข้อ 1 และ 2"],
        answer: 3 // (Tungsten ชื่อเดิมคือ Wolfram ในภาษาเยอรมัน)
    },
    {
        id: 253,
        question: "สถาบัน Bauhaus (เบาฮาวส์) มีอิทธิพลอย่างมากในด้านใด?",
        options: ["การเมืองการปกครอง", "การแพทย์", "ศิลปะและสถาปัตยกรรม", "ดนตรีคลาสสิก"],
        answer: 2
    },
    {
        id: 254,
        question: "สนธิสัญญาแมกนา คาร์ตา (Magna Carta) ปี 1215 เป็นต้นแบบของอะไร?",
        options: ["ระบบทาส", "รัฐธรรมนูญและสิทธิเสรีภาพ", "ระบบทุนนิยม", "สหประชาชาติ"],
        answer: 1
    },
    {
        id: 255,
        question: "สัตว์เลี้ยงลูกด้วยนมชนิดแรกที่มาจากการโคลนนิ่ง (Cloning) คือสัตว์ตัวใด?",
        options: ["แกะดอลลี่", "สุนัขไหลก้า", "ลิงอัลเบิร์ต", "แมวซีซี"],
        answer: 0
    },
    {
        id: 256,
        question: "แม่น้ำโวลก้า (Volga) เป็นแม่น้ำสายยาวที่สุดในทวีปใด?",
        options: ["เอเชีย", "ยุโรป", "แอฟริกา", "อเมริกาเหนือ"],
        answer: 1
    },
    {
        id: 257,
        question: "ใครคือผู้แต่งนวนิยาย 'The Lord of the Rings'?",
        options: ["C.S. Lewis", "J.K. Rowling", "J.R.R. Tolkien", "George R.R. Martin"],
        answer: 2
    },
    {
        id: 258,
        question: "หน่วยความจำแบบ 'SSD' ย่อมาจากอะไร?",
        options: ["Super Speed Drive", "Solid State Drive", "System Storage Disk", "Silicon State Disk"],
        answer: 1
    },
    {
        id: 259,
        question: "ใครคือศิลปินเจ้าของเพลง 'Bohemian Rhapsody'?",
        options: ["The Beatles", "Queen", "Led Zeppelin", "Pink Floyd"],
        answer: 1
    },
    {
        id: 260,
        question: "ในร่างกายมนุษย์ 'เม็ดเลือดขาว' ทำหน้าที่หลักคืออะไร?",
        options: ["ลำเลียงออกซิเจน", "ทำให้เลือดแข็งตัว", "ต่อสู้กับเชื้อโรค", "นำสารอาหารไปเลี้ยงเซลล์"],
        answer: 2
    },
    {
        id: 261,
        question: "ปรากฏการณ์ 'Aurora Borealis' (แสงเหนือ) เกิดขึ้นที่บริเวณใดของโลก?",
        options: ["ขั้วโลกเหนือ", "ขั้วโลกใต้", "เส้นศูนย์สูตร", "ใจกลางมหาสมุทร"],
        answer: 0
    },
    {
        id: 262,
        question: "ใครเป็นคนวาดภาพ 'The Creation of Adam' (พระเจ้าสร้างอาดัม) บนเพดานโบสถ์ซิสทีน?",
        options: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Botticelli"],
        answer: 1
    },
    {
        id: 263,
        question: "ประเทศใดเป็นเจ้าของเกาะ 'บาหลี'?",
        options: ["ไทย", "มาเลเซีย", "ฟิลิปปินส์", "อินโดนีเซีย"],
        answer: 3
    },
    {
        id: 264,
        question: "ทฤษฎีการคัดเลือกโดยธรรมชาติ (Natural Selection) เสนอโดยใคร?",
        options: ["Charles Darwin", "Gregor Mendel", "Jean-Baptiste Lamarck", "Louis Pasteur"],
        answer: 0
    },
    {
        id: 265,
        question: "คำว่า 'Photography' (การถ่ายภาพ) รากศัพท์หมายถึงอะไร?",
        options: ["การจับภาพ", "การวาดด้วยแสง", "การบันทึกความจริง", "เงาสะท้อน"],
        answer: 1
    },
    {
        id: 266,
        question: "ในวงการคอมพิวเตอร์ 'Bug' (บั๊ก) ครั้งแรกเกิดจากแมลงชนิดใด?",
        options: ["มด", "แมลงสาบ", "ผีเสื้อกลางคืน (Moth)", "ยุง"],
        answer: 2
    },
    {
        id: 267,
        question: "ใครคือประธานาธิบดีสหรัฐฯ ที่ถูกลอบสังหารในรถเปิดประทุน?",
        options: ["Abraham Lincoln", "John F. Kennedy", "William McKinley", "James Garfield"],
        answer: 1
    },
    {
        id: 268,
        question: "แร่ธาตุใดที่ช่วยป้องกันโรคคอพอก?",
        options: ["เหล็ก", "แคลเซียม", "ไอโอดีน", "สังกะสี"],
        answer: 2
    },
    {
        id: 269,
        question: "สงครามกลางเมืองอเมริกา (Civil War) เป็นการสู้รบระหว่างฝ่ายใด?",
        options: ["อังกฤษ vs อเมริกา", "เหนือ vs ใต้", "ตะวันออก vs ตะวันตก", "คนผิวขาว vs อินเดียนแดง"],
        answer: 1
    },
    {
        id: 270,
        question: "ระบบปฏิบัติการ Android พัฒนาโดยบริษัทใด (ปัจจุบัน)?",
        options: ["Apple", "Microsoft", "Google", "Samsung"],
        answer: 2
    },
    {
        id: 271,
        question: "ในวรรณคดีไทย 'นางวันทอง' เป็นตัวละครในเรื่องใด?",
        options: ["พระอภัยมณี", "ขุนช้างขุนแผน", "รามเกียรติ์", "สังข์ทอง"],
        answer: 1
    },
    {
        id: 272,
        question: "เมืองใดได้รับฉายาว่า 'Big Apple'?",
        options: ["ลอนดอน", "โตเกียว", "นิวยอร์ก", "ลอสแอนเจลิส"],
        answer: 2
    },
    {
        id: 273,
        question: "ใครคือผู้ก่อตั้งแบรนด์ 'Tesla'?",
        options: ["Elon Musk", "Martin Eberhard", "Marc Tarpenning", "ถูกทุกข้อ (ร่วมก่อตั้ง)"],
        answer: 3
    },
    {
        id: 274,
        question: "ในทางดนตรี วงดุริยางค์ (Orchestra) มีเครื่องดนตรีกลุ่มใดมากที่สุด?",
        options: ["เครื่องเป่าลมไม้", "เครื่องเป่าทองเหลือง", "เครื่องสาย (String)", "เครื่องกระทบ"],
        answer: 2
    },
    {
        id: 275,
        question: "กระดูกที่เล็กที่สุดในร่างกายมนุษย์ ชื่อว่ากระดูกอะไร?",
        options: ["Malleus (ค้อน)", "Incus (ทั่ง)", "Stapes (โกลน)", "Femur (ต้นขา)"],
        answer: 2
    },
    {
        id: 276,
        question: "ประเทศใดเคยใช้ชื่อว่า 'สยาม'?",
        options: ["พม่า", "กัมพูชา", "ไทย", "ลาว"],
        answer: 2
    },
    {
        id: 277,
        question: "ใครเป็นผู้แต่ง 'Romeo and Juliet'?",
        options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
        answer: 1
    },
    {
        id: 278,
        question: "ก๊าซชนิดใดใช้บรรจุในบอลลูนสวรรค์เพื่อให้ลอยได้ (ปลอดภัยกว่าไฮโดรเจน)?",
        options: ["Oxygen", "Nitrogen", "Helium", "Argon"],
        answer: 2
    },
    {
        id: 279,
        question: "สงครามโลกครั้งที่ 2 จบลงหลังจากสหรัฐฯ ทิ้งระเบิดปรมาณูที่เมืองใดบ้าง?",
        options: ["โตเกียว และ โอซาก้า", "ฮิโรชิมา และ นางาซากิ", "เกียวโต และ โยโกฮาม่า", "ฟุกุชิมะ และ เซนได"],
        answer: 1
    },
    {
        id: 280,
        question: "บริษัทใดผลิต iPhone?",
        options: ["Samsung", "Nokia", "Sony", "Apple"],
        answer: 3
    },
    {
        id: 281,
        question: "ในตำนานกรีก 'Achilles' (อคิลลีส) มีจุดอ่อนที่ตรงไหน?",
        options: ["ดวงตา", "หัวใจ", "ข้อเท้า (ส้นเท้า)", "ต้นคอ"],
        answer: 2
    },
    {
        id: 282,
        question: "คลองลัดโพธิ์ เป็นโครงการในพระราชดำริของรัชกาลใด?",
        options: ["รัชกาลที่ 4", "รัชกาลที่ 5", "รัชกาลที่ 9", "รัชกาลที่ 10"],
        answer: 2
    },
    {
        id: 283,
        question: "ใครเป็นคนแรกที่เสนอว่า 'โลกหมุนรอบดวงอาทิตย์' (Heliocentrism)?",
        options: ["Aristotle", "Nicolaus Copernicus", "Isaac Newton", "Ptolemy"],
        answer: 1
    },
    {
        id: 284,
        question: "ประเทศใดเป็นเจ้าของคลองปานามาในปัจจุบัน?",
        options: ["สหรัฐอเมริกา", "สเปน", "โคลอมเบีย", "ปานามา"],
        answer: 3
    },
    {
        id: 285,
        question: "สัตว์ชนิดใดที่มีพิษร้ายแรงที่สุดในโลก (แมงกะพรุน)?",
        options: ["แมงกะพรุนไฟ", "แมงกะพรุนกล่อง (Box Jellyfish)", "แมงกะพรุนพระจันทร์", "แมงกะพรุนลอดช่อง"],
        answer: 1
    },
    {
        id: 286,
        question: "ใครคือผู้ก่อตั้ง Amazon.com?",
        options: ["Jeff Bezos", "Bill Gates", "Jack Ma", "Elon Musk"],
        answer: 0
    },
    {
        id: 287,
        question: "ในทางฟิสิกส์ หน่วยของ 'แรง' (Force) คือ?",
        options: ["Joule", "Watt", "Newton", "Pascal"],
        answer: 2
    },
    {
        id: 288,
        question: "ประเทศใดมีประชากรน้อยที่สุดในอาเซียน?",
        options: ["ลาว", "สิงคโปร์", "บรูไน", "ติมอร์-เลสเต"],
        answer: 2
    },
    {
        id: 289,
        question: "ใครคือศิลปินผู้วาดภาพ 'Girl with a Pearl Earring'?",
        options: ["Rembrandt", "Johannes Vermeer", "Van Gogh", "Picasso"],
        answer: 1
    },
    {
        id: 290,
        question: "ภาษา C++ พัฒนาต่อยอดมาจากภาษาใด?",
        options: ["Java", "Python", "C", "Pascal"],
        answer: 2
    },
    {
        id: 291,
        question: "ในระบบสุริยะ ดาวเคราะห์ดวงใดร้อนที่สุด?",
        options: ["ดาวพุธ", "ดาวศุกร์", "ดาวอังคาร", "ดาวพฤหัสบดี"],
        answer: 1 // (ดาวศุกร์ร้อนกว่าดาวพุธเพราะภาวะเรือนกระจก)
    },
    {
        id: 292,
        question: "ใครคือจักรพรรดิองค์แรกของจีน?",
        options: ["จิ๋นซีฮ่องเต้ (Qin Shi Huang)", "ฮั่นเกาจู", "ถังไท่จง", "ซุนยัดเซ็น"],
        answer: 0
    },
    {
        id: 293,
        question: "ปฏิกิริยาออกซิเดชัน (Oxidation) คือปฏิกิริยาที่มีการ?",
        options: ["รับอิเล็กตรอน", "เสียอิเล็กตรอน", "รับโปรตอน", "เสียโปรตอน"],
        answer: 1
    },
    {
        id: 294,
        question: "วรรณคดีเรื่อง 'อิเหนา' มีที่มาจากนิทานของชาติใด?",
        options: ["พม่า", "เขมร", "ชวา (อินโดนีเซีย)", "อินเดีย"],
        answer: 2
    },
    {
        id: 295,
        question: "ใครคือผู้คิดค้นหลอดไฟ LED สีน้ำเงิน (Blue LED) จนได้รับรางวัลโนเบล?",
        options: ["Shuji Nakamura (และคณะ)", "Thomas Edison", "Nikola Tesla", "Albert Einstein"],
        answer: 0
    },
    {
        id: 296,
        question: "เมืองหลวงของประเทศเวียดนาม คือเมืองใด?",
        options: ["โฮจิมินห์", "ดานัง", "ฮานอย", "เว้"],
        answer: 2
    },
    {
        id: 297,
        question: "ในทางดาราศาสตร์ 'Black Hole' เกิดจากการยุบตัวของอะไร?",
        options: ["ดาวเคราะห์ก๊าซ", "ดาวฤกษ์มวลมาก", "ดาวหาง", "เนบิวลา"],
        answer: 1
    },
    {
        id: 298,
        question: "ใครคือผู้แต่งเพลง 'Yesterday' ของ The Beatles?",
        options: ["John Lennon", "Paul McCartney", "George Harrison", "Ringo Starr"],
        answer: 1
    },
    {
        id: 299,
        question: "ธาตุที่แข็งที่สุดตามสเกล Mohs คืออะไร?",
        options: ["Corundum", "Topaz", "Diamond", "Quartz"],
        answer: 2
    },
    {
        id: 300,
        question: "ในประวัติศาสตร์อยุธยา พระเจ้าเสือ มีชื่อจริงว่าอะไร?",
        options: ["สมเด็จพระนารายณ์", "หลวงสรศักดิ์ (เดื่อ)", "ขุนวรวงศาธิราช", "พระเพทราชา"],
        answer: 1
    }
]; // จบ Array อย่างสมบูรณ์