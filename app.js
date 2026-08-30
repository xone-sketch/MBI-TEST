const questions = [

  // =========================
  // E / I — ENERGY
  // =========================

  {
    text: "Saya merasa berenergi ketika menghabiskan waktu bersama banyak orang.",
    dimension: "EI",
    positive: "E"
  },
  {
    text: "Saya lebih nyaman menghabiskan waktu sendirian untuk mengisi energi.",
    dimension: "EI",
    positive: "I"
  },
  {
    text: "Saya senang menjadi pusat perhatian dalam sebuah kelompok.",
    dimension: "EI",
    positive: "E"
  },
  {
    text: "Saya lebih suka berbicara dengan satu atau dua orang daripada berada di keramaian.",
    dimension: "EI",
    positive: "I"
  },
  {
    text: "Saya biasanya memulai percakapan dengan orang yang baru saya kenal.",
    dimension: "EI",
    positive: "E"
  },
  {
    text: "Saya membutuhkan waktu sendiri setelah terlalu lama bersosialisasi.",
    dimension: "EI",
    positive: "I"
  },
  {
    text: "Saya menikmati bekerja dalam kelompok daripada bekerja sendirian.",
    dimension: "EI",
    positive: "E"
  },
  {
    text: "Saya sering berpikir dahulu sebelum berbicara.",
    dimension: "EI",
    positive: "I"
  },
  {
    text: "Saya mudah berkenalan dengan orang baru.",
    dimension: "EI",
    positive: "E"
  },
  {
    text: "Saya merasa nyaman jika memiliki banyak waktu pribadi.",
    dimension: "EI",
    positive: "I"
  },

  // =========================
  // S / N — INFORMATION
  // =========================

  {
    text: "Saya lebih memperhatikan fakta dan detail yang nyata.",
    dimension: "SN",
    positive: "S"
  },
  {
    text: "Saya sering membayangkan berbagai kemungkinan yang belum terjadi.",
    dimension: "SN",
    positive: "N"
  },
  {
    text: "Saya lebih percaya pada pengalaman nyata daripada teori.",
    dimension: "SN",
    positive: "S"
  },
  {
    text: "Saya tertarik pada ide, konsep, dan kemungkinan masa depan.",
    dimension: "SN",
    positive: "N"
  },
  {
    text: "Saya lebih suka instruksi yang jelas dan praktis.",
    dimension: "SN",
    positive: "S"
  },
  {
    text: "Saya sering melihat pola atau hubungan yang tidak langsung terlihat.",
    dimension: "SN",
    positive: "N"
  },
  {
    text: "Saya lebih tertarik pada apa yang sedang terjadi sekarang.",
    dimension: "SN",
    positive: "S"
  },
  {
    text: "Saya suka berimajinasi tentang bagaimana sesuatu bisa menjadi lebih baik.",
    dimension: "SN",
    positive: "N"
  },
  {
    text: "Saya biasanya memperhatikan detail kecil yang sering dilewatkan orang lain.",
    dimension: "SN",
    positive: "S"
  },
  {
    text: "Saya sering memikirkan makna atau kemungkinan di balik suatu kejadian.",
    dimension: "SN",
    positive: "N"
  },

  // =========================
  // T / F — DECISION
  // =========================

  {
    text: "Ketika mengambil keputusan, saya lebih mengutamakan logika.",
    dimension: "TF",
    positive: "T"
  },
  {
    text: "Saya mempertimbangkan perasaan orang lain sebelum mengambil keputusan.",
    dimension: "TF",
    positive: "F"
  },
  {
    text: "Saya lebih menghargai kejujuran daripada menjaga perasaan seseorang.",
    dimension: "TF",
    positive: "T"
  },
  {
    text: "Saya mudah memahami bagaimana perasaan orang lain.",
    dimension: "TF",
    positive: "F"
  },
  {
    text: "Saya suka menganalisis masalah secara objektif.",
    dimension: "TF",
    positive: "T"
  },
  {
    text: "Saya berusaha menjaga keharmonisan ketika terjadi konflik.",
    dimension: "TF",
    positive: "F"
  },
  {
    text: "Saya cenderung mencari kesalahan dalam sebuah argumen.",
    dimension: "TF",
    positive: "T"
  },
  {
    text: "Saya merasa tidak enak jika keputusan saya membuat orang lain kecewa.",
    dimension: "TF",
    positive: "F"
  },
  {
    text: "Bagi saya, keputusan yang masuk akal lebih penting daripada keputusan yang menyenangkan semua orang.",
    dimension: "TF",
    positive: "T"
  },
  {
    text: "Saya sering mempertimbangkan nilai dan perasaan pribadi ketika memilih sesuatu.",
    dimension: "TF",
    positive: "F"
  },

  // =========================
  // J / P — LIFESTYLE
  // =========================

  {
    text: "Saya suka membuat rencana sebelum melakukan sesuatu.",
    dimension: "JP",
    positive: "J"
  },
  {
    text: "Saya lebih suka membiarkan pilihan tetap terbuka.",
    dimension: "JP",
    positive: "P"
  },
  {
    text: "Saya merasa puas ketika tugas selesai jauh sebelum tenggat waktu.",
    dimension: "JP",
    positive: "J"
  },
  {
    text: "Saya sering bekerja paling baik ketika mendekati batas waktu.",
    dimension: "JP",
    positive: "P"
  },
  {
    text: "Saya suka jadwal yang teratur dan terencana.",
    dimension: "JP",
    positive: "J"
  },
  {
    text: "Saya menikmati perubahan rencana secara spontan.",
    dimension: "JP",
    positive: "P"
  },
  {
    text: "Saya merasa lebih tenang ketika segala sesuatu sudah dipersiapkan.",
    dimension: "JP",
    positive: "J"
  },
  {
    text: "Saya lebih suka mengikuti situasi daripada membuat jadwal yang ketat.",
    dimension: "JP",
    positive: "P"
  },
  {
    text: "Saya cenderung menyelesaikan pekerjaan sebelum memulai hal baru.",
    dimension: "JP",
    positive: "J"
  },
  {
    text: "Saya suka kebebasan untuk mengubah rencana sesuai keadaan.",
    dimension: "JP",
    positive: "P"
  }

];


// =====================================
// DATA 16 TIPE MBTI
// =====================================

const personalities = {

  INTJ: {
    name: "The Architect",
    short: "Strategis, mandiri, dan berpikir jauh ke depan.",
    description:
      "Kamu adalah tipe yang cenderung strategis, analitis, mandiri, dan berorientasi pada tujuan. Kamu suka memahami sistem secara mendalam dan mencari cara paling efektif untuk mencapai hasil yang diinginkan.",
    strengths: [
      "Strategis dan mampu melihat gambaran besar",
      "Mandiri dalam mengambil keputusan",
      "Suka memecahkan masalah kompleks",
      "Berorientasi pada tujuan dan efisiensi"
    ],
    challenges: [
      "Kadang terlalu kritis terhadap diri sendiri maupun orang lain",
      "Bisa terlihat terlalu serius atau sulit didekati",
      "Cenderung kurang sabar terhadap proses yang dianggap tidak efisien"
    ],
    workStyle:
      "Kamu biasanya berkembang dalam lingkungan yang memberikan kebebasan berpikir, tantangan intelektual, dan kesempatan untuk mengembangkan strategi.",
    social:
      "Kamu cenderung memiliki lingkaran sosial yang tidak terlalu besar tetapi menghargai hubungan yang bermakna dan mendalam."
  },

  INTP: {
    name: "The Logician",
    short: "Analitis, penasaran, dan suka mengeksplorasi ide.",
    description:
      "Kamu cenderung memiliki rasa ingin tahu yang tinggi dan senang memahami bagaimana sesuatu bekerja. Kamu menikmati eksplorasi ide, teori, dan kemungkinan baru.",
    strengths: [
      "Analitis dan logis",
      "Kreatif dalam memecahkan masalah",
      "Terbuka terhadap ide baru",
      "Mampu melihat hubungan antar konsep"
    ],
    challenges: [
      "Bisa terlalu lama menganalisis",
      "Kadang kurang memperhatikan detail praktis",
      "Bisa kehilangan minat setelah rasa penasaran terpenuhi"
    ],
    workStyle:
      "Kamu biasanya cocok dengan pekerjaan yang memberikan kebebasan berpikir, eksplorasi, riset, dan pemecahan masalah.",
    social:
      "Kamu mungkin tidak selalu aktif secara sosial, tetapi dapat sangat menikmati percakapan mendalam dengan orang yang memiliki minat serupa."
  },

  ENTJ: {
    name: "The Commander",
    short: "Tegas, percaya diri, dan berorientasi pada pencapaian.",
    description:
      "Kamu cenderung tegas, terorganisir, percaya diri, dan nyaman mengambil tanggung jawab. Kamu suka menetapkan tujuan dan mencari cara agar tujuan tersebut tercapai.",
    strengths: [
      "Kemampuan memimpin",
      "Percaya diri dalam mengambil keputusan",
      "Strategis dan berorientasi hasil",
      "Mampu mengorganisasi orang dan sumber daya"
    ],
    challenges: [
      "Bisa terlihat terlalu dominan",
      "Kadang kurang sabar terhadap orang yang bergerak lebih lambat",
      "Perlu memperhatikan aspek emosional dalam pengambilan keputusan"
    ],
    workStyle:
      "Kamu biasanya berkembang ketika memiliki target yang jelas, tanggung jawab besar, dan kesempatan untuk memimpin.",
    social:
      "Kamu cenderung aktif dalam lingkungan sosial dan tidak takut menyampaikan pendapat secara langsung."
  },

  ENTP: {
    name: "The Debater",
    short: "Kreatif, penuh ide, dan senang menantang pemikiran.",
    description:
      "Kamu cenderung cepat berpikir, kreatif, penuh rasa ingin tahu, dan menikmati diskusi. Kamu suka melihat suatu masalah dari berbagai sudut pandang.",
    strengths: [
      "Cepat menghasilkan ide",
      "Kreatif dan inovatif",
      "Pandai melihat berbagai kemungkinan",
      "Mampu berargumentasi dengan baik"
    ],
    challenges: [
      "Bisa mudah bosan dengan rutinitas",
      "Kadang terlalu suka berdebat",
      "Tidak selalu menyelesaikan semua ide yang dimulai"
    ],
    workStyle:
      "Kamu cocok dengan lingkungan yang dinamis, inovatif, dan memberikan ruang untuk bereksperimen.",
    social:
      "Kamu biasanya mudah terlibat dalam percakapan dan menikmati bertukar ide dengan banyak orang."
  },

  INFJ: {
    name: "The Advocate",
    short: "Intuitif, empatik, dan memiliki visi yang kuat.",
    description:
      "Kamu cenderung reflektif, intuitif, penuh empati, dan memiliki nilai pribadi yang kuat. Kamu sering memikirkan makna yang lebih dalam dari suatu pengalaman.",
    strengths: [
      "Empati tinggi",
      "Intuitif terhadap kebutuhan orang lain",
      "Memiliki visi dan tujuan yang kuat",
      "Mampu memahami masalah secara mendalam"
    ],
    challenges: [
      "Mudah terlalu memikirkan banyak hal",
      "Bisa terlalu idealis",
      "Kadang sulit mengatakan tidak kepada orang lain"
    ],
    workStyle:
      "Kamu biasanya berkembang dalam pekerjaan yang memiliki makna dan memungkinkanmu membantu orang atau menghasilkan perubahan positif.",
    social:
      "Kamu cenderung memilih hubungan yang mendalam daripada memiliki banyak hubungan yang dangkal."
  },

  INFP: {
    name: "The Mediator",
    short: "Idealis, kreatif, empatik, dan menghargai nilai pribadi.",
    description:
      "Kamu cenderung memiliki dunia batin yang kaya, sangat menghargai keaslian, dan berusaha hidup sesuai dengan nilai yang kamu yakini.",
    strengths: [
      "Empatik dan penuh perhatian",
      "Kreatif dan imajinatif",
      "Memiliki prinsip pribadi yang kuat",
      "Mampu memahami perspektif orang lain"
    ],
    challenges: [
      "Bisa terlalu sensitif terhadap kritik",
      "Kadang terlalu idealis",
      "Cenderung menghindari konflik"
    ],
    workStyle:
      "Kamu biasanya cocok dengan pekerjaan kreatif atau pekerjaan yang memiliki nilai dan tujuan yang terasa bermakna.",
    social:
      "Kamu menghargai hubungan yang tulus dan biasanya membutuhkan waktu untuk benar-benar terbuka kepada orang lain."
  },

  ENFJ: {
    name: "The Protagonist",
    short: "Hangat, inspiratif, dan berorientasi pada orang lain.",
    description:
      "Kamu cenderung hangat, komunikatif, empatik, dan memiliki kemampuan untuk memahami serta memotivasi orang lain.",
    strengths: [
      "Komunikatif",
      "Empatik",
      "Mampu memotivasi orang lain",
      "Pandai membangun hubungan"
    ],
    challenges: [
      "Kadang terlalu memikirkan kebutuhan orang lain",
      "Bisa sulit menerima penolakan",
      "Berisiko mengabaikan kebutuhan diri sendiri"
    ],
    workStyle:
      "Kamu biasanya berkembang dalam lingkungan kolaboratif yang memungkinkanmu bekerja dengan dan membantu orang lain.",
    social:
      "Kamu biasanya menikmati interaksi sosial dan sering menjadi orang yang menghubungkan anggota kelompok."
  },

  ENFP: {
    name: "The Campaigner",
    short: "Antusias, kreatif, spontan, dan penuh kemungkinan.",
    description:
      "Kamu cenderung penuh energi, rasa ingin tahu, kreativitas, dan antusiasme. Kamu mudah melihat peluang baru dan senang mengeksplorasi pengalaman.",
    strengths: [
      "Kreatif dan penuh ide",
      "Antusias",
      "Mudah beradaptasi",
      "Pandai melihat potensi orang lain"
    ],
    challenges: [
      "Mudah kehilangan fokus",
      "Bisa bosan dengan rutinitas",
      "Kadang terlalu banyak memulai proyek"
    ],
    workStyle:
      "Kamu biasanya cocok dengan lingkungan yang fleksibel, kreatif, dan memberikan kesempatan untuk mencoba hal baru.",
    social:
      "Kamu cenderung mudah membangun koneksi dan menikmati percakapan yang penuh energi."
  },

  ISTJ: {
    name: "The Logistician",
    short: "Teratur, bertanggung jawab, dan dapat diandalkan.",
    description:
      "Kamu cenderung praktis, disiplin, terorganisir, dan serius terhadap tanggung jawab. Kamu menghargai struktur dan konsistensi.",
    strengths: [
      "Disiplin",
      "Bertanggung jawab",
      "Teliti",
      "Konsisten"
    ],
    challenges: [
      "Bisa terlalu kaku terhadap perubahan",
      "Kadang terlalu fokus pada aturan",
      "Mungkin membutuhkan waktu untuk beradaptasi dengan cara baru"
    ],
    workStyle:
      "Kamu biasanya berkembang dalam lingkungan yang terstruktur dengan tanggung jawab dan standar yang jelas.",
    social:
      "Kamu cenderung menunjukkan kepedulian melalui tindakan nyata daripada kata-kata."
  },

  ISFJ: {
    name: "The Defender",
    short: "Peduli, teliti, loyal, dan suka membantu.",
    description:
      "Kamu cenderung hangat, bertanggung jawab, teliti, dan sangat memperhatikan kebutuhan orang di sekitar.",
    strengths: [
      "Peduli terhadap orang lain",
      "Loyal",
      "Teliti",
      "Bertanggung jawab"
    ],
    challenges: [
      "Bisa terlalu mengutamakan kebutuhan orang lain",
      "Sulit menolak permintaan",
      "Kurang nyaman dengan konflik"
    ],
    workStyle:
      "Kamu biasanya cocok dengan lingkungan yang stabil, terorganisir, dan memungkinkanmu memberikan kontribusi nyata.",
    social:
      "Kamu menghargai hubungan yang stabil dan biasanya sangat loyal kepada orang yang kamu percaya."
  },

  ESTJ: {
    name: "The Executive",
    short: "Terorganisir, tegas, praktis, dan fokus pada hasil.",
    description:
      "Kamu cenderung praktis, tegas, terorganisir, dan memiliki kemampuan kuat dalam mengatur orang maupun pekerjaan.",
    strengths: [
      "Terorganisir",
      "Tegas",
      "Praktis",
      "Mampu menyelesaikan pekerjaan"
    ],
    challenges: [
      "Bisa terlihat terlalu keras",
      "Kurang sabar terhadap ketidakefisienan",
      "Perlu memberi ruang bagi pendekatan yang berbeda"
    ],
    workStyle:
      "Kamu biasanya berkembang dalam lingkungan yang memiliki struktur, target, dan tanggung jawab yang jelas.",
    social:
      "Kamu cenderung terbuka dan langsung dalam berkomunikasi serta senang menjadi bagian aktif dalam kelompok."
  },

  ESFJ: {
    name: "The Consul",
    short: "Ramah, perhatian, kooperatif, dan suka membantu.",
    description:
      "Kamu cenderung ramah, sosial, perhatian, dan sangat menghargai hubungan harmonis dengan orang lain.",
    strengths: [
      "Ramah",
      "Peduli",
      "Kooperatif",
      "Pandai menjaga hubungan"
    ],
    challenges: [
      "Bisa terlalu memperhatikan pendapat orang lain",
      "Sulit menghadapi konflik",
      "Kadang membutuhkan validasi sosial"
    ],
    workStyle:
      "Kamu biasanya cocok dalam lingkungan kolaboratif yang memungkinkanmu berinteraksi dan membantu orang lain.",
    social:
      "Hubungan sosial biasanya menjadi bagian penting dalam kehidupanmu dan kamu cenderung menikmati kebersamaan."
  },

  ISTP: {
    name: "The Virtuoso",
    short: "Praktis, tenang, fleksibel, dan suka memecahkan masalah.",
    description:
      "Kamu cenderung tenang, mandiri, praktis, dan suka memahami cara kerja sesuatu melalui pengalaman langsung.",
    strengths: [
      "Praktis",
      "Tenang dalam situasi sulit",
      "Cepat menemukan solusi",
      "Fleksibel"
    ],
    challenges: [
      "Bisa kurang tertarik pada aturan yang tidak dianggap perlu",
      "Kadang sulit menjelaskan perasaan",
      "Mudah bosan dengan rutinitas"
    ],
    workStyle:
      "Kamu biasanya berkembang dalam pekerjaan yang memberikan kebebasan, tantangan praktis, dan kesempatan menggunakan keterampilan langsung.",
    social:
      "Kamu mungkin tidak selalu ekspresif tetapi dapat menunjukkan kepedulian melalui tindakan."
  },

  ISFP: {
    name: "The Adventurer",
    short: "Fleksibel, sensitif, kreatif, dan menghargai kebebasan.",
    description:
      "Kamu cenderung lembut, fleksibel, kreatif, dan memiliki apresiasi tinggi terhadap pengalaman serta keindahan di sekitar.",
    strengths: [
      "Kreatif",
      "Fleksibel",
      "Empatik",
      "Mampu menikmati pengalaman saat ini"
    ],
    challenges: [
      "Bisa menghindari konflik",
      "Kadang sulit membuat rencana jangka panjang",
      "Mudah merasa tertekan oleh aturan yang terlalu kaku"
    ],
    workStyle:
      "Kamu biasanya cocok dengan lingkungan yang fleksibel dan memungkinkanmu mengekspresikan kreativitas.",
    social:
      "Kamu cenderung hangat kepada orang yang dekat dan menghargai hubungan yang autentik."
  },

  ESTP: {
    name: "The Entrepreneur",
    short: "Spontan, berani, praktis, dan suka mengambil peluang.",
    description:
      "Kamu cenderung energik, spontan, berani mengambil risiko, dan suka belajar melalui pengalaman langsung.",
    strengths: [
      "Berani mengambil tindakan",
      "Cepat beradaptasi",
      "Praktis",
      "Percaya diri"
    ],
    challenges: [
      "Bisa terlalu impulsif",
      "Kadang kurang memikirkan konsekuensi jangka panjang",
      "Mudah bosan dengan rutinitas"
    ],
    workStyle:
      "Kamu biasanya berkembang dalam lingkungan cepat, dinamis, kompetitif, dan penuh tantangan.",
    social:
      "Kamu cenderung mudah bergaul dan menikmati pengalaman sosial yang spontan."
  },

  ESFP: {
    name: "The Entertainer",
    short: "Ramah, spontan, menyenangkan, dan penuh energi.",
    description:
      "Kamu cenderung hangat, spontan, optimistis, dan menikmati pengalaman bersama orang lain. Kamu biasanya membawa energi positif ke lingkungan sekitar.",
    strengths: [
      "Ramah",
      "Optimistis",
      "Spontan",
      "Pandai membuat suasana menyenangkan"
    ],
    challenges: [
      "Bisa mudah terdistraksi",
      "Kurang menyukai rutinitas",
      "Kadang lebih fokus pada saat ini daripada rencana jangka panjang"
    ],
    workStyle:
      "Kamu biasanya cocok dengan pekerjaan yang melibatkan interaksi, kreativitas, aktivitas, dan variasi.",
    social:
      "Kamu biasanya menikmati kebersamaan dan mudah membuat orang lain merasa nyaman."
  }

};


// =====================================
// STATE
// =====================================

let currentQuestion = 0;
let answers = [];


// =====================================
// ELEMENT
// =====================================

const startBtn =
  document.getElementById("startBtn");

const restartBtn =
  document.getElementById("restartBtn");

const hero =
  document.querySelector(".hero");

const testSection =
  document.getElementById("testSection");

const resultSection =
  document.getElementById("resultSection");

const questionNumber =
  document.getElementById("questionNumber");

const progressPercent =
  document.getElementById("progressPercent");

const progressBar =
  document.getElementById("progressBar");

const category =
  document.getElementById("category");

const question =
  document.getElementById("question");

const answerButtons =
  document.querySelectorAll(".answer");


// =====================================
// START TEST
// =====================================

startBtn.addEventListener("click", startTest);

function startTest() {

  currentQuestion = 0;
  answers = [];

  hero.classList.add("hidden");

  resultSection.classList.add("hidden");

  testSection.classList.remove("hidden");

  showQuestion();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// =====================================
// SHOW QUESTION
// =====================================

function showQuestion() {

  const q =
    questions[currentQuestion];

  const number =
    currentQuestion + 1;

  const total =
    questions.length;

  const percent =
    Math.round((number / total) * 100);

  question.textContent =
    q.text;

  questionNumber.textContent =
    `Pertanyaan ${number} dari ${total}`;

  progressPercent.textContent =
    `${percent}%`;

  progressBar.style.width =
    `${percent}%`;

  if (q.dimension === "EI") {
    category.textContent = "ENERGY";
  }

  if (q.dimension === "SN") {
    category.textContent = "INFORMATION";
  }

  if (q.dimension === "TF") {
    category.textContent = "DECISION";
  }

  if (q.dimension === "JP") {
    category.textContent = "LIFESTYLE";
  }

}


// =====================================
// ANSWER CLICK
// =====================================

answerButtons.forEach(button => {

  button.addEventListener("click", () => {

    const value =
      Number(button.dataset.value);

    answers.push({
      question: currentQuestion,
      value
    });

    currentQuestion++;

    if (currentQuestion >= questions.length) {

      calculateResult();

      return;
    }

    showQuestion();

  });

});


// =====================================
// CALCULATE MBTI
// =====================================

function calculateResult() {

function getDimensionResult(
  firstScore,
  secondScore,
  firstLetter,
  secondLetter
) {

  const total =
    firstScore + secondScore;


  if (total === 0) {

    return {
      type: firstLetter,
      firstPercentage: 50,
      secondPercentage: 50
    };

  }


  const firstPercentage =
    Math.round(
      (firstScore / total) * 100
    );


  const secondPercentage =
    100 - firstPercentage;


  let type;


  if (firstScore >= secondScore) {

    type = firstLetter;

  } else {

    type = secondLetter;

  }


  return {

    type,

    firstPercentage,

    secondPercentage

  };

}

  const scores = {
    E: 0,
    I: 0,

    S: 0,
    N: 0,

    T: 0,
    F: 0,

    J: 0,
    P: 0
  };


  // =====================================
  // HITUNG SKOR SETIAP JAWABAN
  // =====================================

  answers.forEach(answer => {

    const q = questions[answer.question];

    const value = Number(answer.value);

    // Skala:
    // 1 = sangat tidak setuju
    // 2 = tidak setuju
    // 3 = netral
    // 4 = setuju
    // 5 = sangat setuju

    scores[q.positive] += value;

  });


  // =====================================
  // HITUNG HASIL SETIAP DIMENSI
  // =====================================

  const EI = getDimensionResult(
    scores.E,
    scores.I,
    "E",
    "I"
  );

  const SN = getDimensionResult(
    scores.S,
    scores.N,
    "S",
    "N"
  );

  const TF = getDimensionResult(
    scores.T,
    scores.F,
    "T",
    "F"
  );

  const JP = getDimensionResult(
    scores.J,
    scores.P,
    "J",
    "P"
  );


  // =====================================
  // GABUNGKAN 4 DIMENSI
  // =====================================

  const type =
    EI.type +
    SN.type +
    TF.type +
    JP.type;


  console.log("=================================");
  console.log("🧠 HASIL MBTI");
  console.log("=================================");
  console.log("E:", scores.E);
  console.log("I:", scores.I);
  console.log("S:", scores.S);
  console.log("N:", scores.N);
  console.log("T:", scores.T);
  console.log("F:", scores.F);
  console.log("J:", scores.J);
  console.log("P:", scores.P);
  console.log("TYPE:", type);
  console.log("=================================");


  showResult(type, scores);

}

// =====================================
// SHOW RESULT
// =====================================

function showResult(type, scores) {

  testSection.classList.add("hidden");

  resultSection.classList.remove("hidden");


  const personality =
    personalities[type];


  // =========================
  // BASIC RESULT
  // =========================

  document.getElementById(
    "resultType"
  ).textContent = type;


  document.getElementById(
    "resultName"
  ).textContent = personality.name;


  document.getElementById(
    "resultShort"
  ).textContent = personality.short;


  document.getElementById(
    "resultDescription"
  ).textContent = personality.description;


  // =========================
  // STRENGTHS
  // =========================

  const strengthsList =
    document.getElementById(
      "strengthsList"
    );

  strengthsList.innerHTML = "";


  personality.strengths.forEach(
    strength => {

      const li =
        document.createElement("li");

      li.textContent = strength;

      strengthsList.appendChild(li);

    }
  );


  // =========================
  // CHALLENGES
  // =========================

  const challengesList =
    document.getElementById(
      "challengesList"
    );

  challengesList.innerHTML = "";


  personality.challenges.forEach(
    challenge => {

      const li =
        document.createElement("li");

      li.textContent = challenge;

      challengesList.appendChild(li);

    }
  );


  // =========================
  // WORK STYLE
  // =========================

  document.getElementById(
    "workStyle"
  ).textContent =
    personality.workStyle;


  // =========================
  // SOCIAL STYLE
  // =========================

  document.getElementById(
    "socialStyle"
  ).textContent =
    personality.social;


  // =========================
  // DIMENSIONS
  // =========================

  updateDimension(
    "eBar",
    "eScore",
    scores.E,
    scores.I
  );


  updateDimension(
    "snBar",
    "snScore",
    scores.S,
    scores.N
  );


  updateDimension(
    "tfBar",
    "tfScore",
    scores.T,
    scores.F
  );


  updateDimension(
    "jpBar",
    "jpScore",
    scores.J,
    scores.P
  );


  // =========================
  // SCROLL TOP
  // =========================

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// =====================================
// DIMENSION SCORE
// =====================================

function updateDimension(
  barId,
  scoreId,
  firstScore,
  secondScore
) {

  const total =
    firstScore + secondScore;


  if (total === 0) {

    document.getElementById(
      barId
    ).style.width = "50%";


    document.getElementById(
      scoreId
    ).textContent = "50% / 50%";


    return;
  }


  const firstPercentage =
    Math.round(
      (firstScore / total) * 100
    );


  const secondPercentage =
    100 - firstPercentage;


  document.getElementById(
    barId
  ).style.width =
    `${firstPercentage}%`;


  document.getElementById(
    scoreId
  ).textContent =
    `${firstPercentage}% / ${secondPercentage}%`;

}

// =====================================
// RESTART
// =====================================

restartBtn.addEventListener(
  "click",
  () => {

    currentQuestion = 0;
    answers = [];

    resultSection.classList.add("hidden");

    hero.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }
);
