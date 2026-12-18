
const $ = (id) => document.getElementById(id);

// ========================================
// 1. عناصر الصفحة
// ========================================

const startBtn = $("startBtn");
const audienceSection = $("audienceSection");
const learningSection = $("learningSection");
const quizSection = $("quizSection");
const lessonSection = $("lessonSection");

const languageBtn = $("languageBtn");
const themeBtn = $("themeBtn");

const backToLibrary = $("backToLibrary");
const lessonNumber = $("lessonNumber");
const lessonTitle = $("lessonTitle");
const lessonIntro = $("lessonIntro");
const lessonProgressBar = $("lessonProgressBar");
const lessonContent = $("lessonContent");

const lessonQuestionTitle = $("lessonQuestionTitle");
const lessonQuestion = $("lessonQuestion");
const lessonOptions = $("lessonOptions");
const lessonFeedback = $("lessonFeedback");
const lessonNext = $("lessonNext");

const lessonHeading = document.querySelector(".lesson-heading");
const lessonQuiz = document.querySelector(".lesson-quiz");

// ========================================
// 2. اللغة والسياق
// ========================================

let currentLanguage = "ar";
let selectedAudience = "";
let currentLesson = "";

let lessonStage = "pre";
let currentAssessmentQuestion = 0;
let selectedAssessmentAnswer = null;
let assessmentAnswers = [];
let activeAssessment = [];

// ========================================
// 3. أدوات مساعدة
// ========================================

function showSection(section) {
  if (!section) return;

  section.classList.remove("hidden");

  section.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function hideSection(section) {
  if (section) section.classList.add("hidden");
}

function setText(element, value) {
  if (element) element.textContent = value;
}

function getLessonKeys() {
  return Object.keys(learningContent);
}

function getCurrentLessonData() {
  if (!currentLesson || !learningContent[currentLesson]) {
    return null;
  }

  return learningContent[currentLesson][currentLanguage];
}

// ========================================
// 4. بدء التطبيق واختيار الجمهور
// ========================================

if (startBtn) {
  startBtn.addEventListener("click", () => {
    showSection(audienceSection);
  });
}

document.querySelectorAll(".audience-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".audience-card").forEach((item) => {
      item.classList.remove("selected");
    });

    card.classList.add("selected");

    selectedAudience = card.dataset.audience || "";

    hideSection(audienceSection);
    hideSection(quizSection);

    showSection(learningSection);
    renderLearningProgress();
  });
});

// ========================================
// 5. الوضع الليلي
// ========================================

function applyTheme(theme) {
  const isDark = theme === "dark";

  document.body.classList.toggle("dark-mode", isDark);

  if (themeBtn) {
    themeBtn.textContent = isDark ? "☀" : "☾";
  }

  localStorage.setItem("wiqayaTheme", theme);
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark-mode");

    applyTheme(isDark ? "light" : "dark");
  });
}

try {
  if (localStorage.getItem("wiqayaTheme") === "dark") {
    applyTheme("dark");
  }
} catch (error) {
  console.warn("Theme storage unavailable.");
}

// ========================================
// 6. محتوى الدروس
// ========================================

const learningContent = {

  basics: {
    ar: {
      title: "ما هو سرطان الثدي؟",
      intro: "لنفهم أولًا كيف يحدث هذا المرض.",

      sections: [
        {
          heading: "ما هو سرطان الثدي؟",
          text: "سرطان الثدي مرض يحدث عندما تبدأ بعض خلايا الثدي في النمو بصورة غير طبيعية وغير منظمة. وقد تتجمع هذه الخلايا لتكوّن ورمًا."
        },
        {
          heading: "كيف تبدأ المشكلة؟",
          text: "تحدث تغيرات في الخلايا تجعلها تنمو وتنقسم بطريقة غير طبيعية. وتختلف طبيعة المرض من شخص إلى آخر."
        },
        {
          heading: "هل كل ورم يعني سرطانًا؟",
          text: "لا. توجد كتل وتغيرات حميدة وغير سرطانية أيضًا. لذلك لا يمكن تحديد طبيعة أي كتلة بالاعتماد على اللمس أو المعلومات العامة وحدها."
        }
      ]
    },

    en: {
      title: "What is breast cancer?",
      intro: "Let's first understand how this disease develops.",

      sections: [
        {
          heading: "What is breast cancer?",
          text: "Breast cancer is a disease in which some breast cells begin to grow abnormally. These cells may form a lump or mass."
        },
        {
          heading: "How does it begin?",
          text: "Changes in cells can cause them to grow and divide abnormally. The disease can differ from one person to another."
        },
        {
          heading: "Does every lump mean cancer?",
          text: "No. Some breast lumps and changes are benign and non-cancerous. A lump cannot be identified by touch or general information alone."
        }
      ]
    }
  },

  signs: {
    ar: {
      title: "علامات تستحق الانتباه",
      intro: "معرفة التغيرات تساعد على طلب التقييم الطبي في الوقت المناسب.",

      sections: [
        {
          heading: "تغيرات في الثدي",
          text: "من التغيرات التي تستحق الانتباه ظهور كتلة جديدة أو تغير واضح في حجم الثدي أو شكله."
        },
        {
          heading: "تغيرات الجلد والحلمة",
          text: "قد تشمل التغيرات مظهر الجلد أو الحلمة، أو ظهور إفرازات غير معتادة من الحلمة."
        },
        {
          heading: "ماذا أفعل عند ملاحظة تغير؟",
          text: "أي تغير جديد أو غير معتاد يستحق استشارة مختص صحي. لا يعني وجود هذه العلامات بالضرورة الإصابة بالسرطان، ولا ينبغي تجاهلها لمجرد عدم وجود ألم."
        }
      ]
    },

    en: {
      title: "Changes worth noticing",
      intro: "Understanding changes can help people seek medical evaluation when needed.",

      sections: [
        {
          heading: "Changes in the breast",
          text: "Changes worth noticing include a new lump or a noticeable change in breast size or shape."
        },
        {
          heading: "Skin and nipple changes",
          text: "Changes may affect the appearance of the skin or nipple, or include unusual nipple discharge."
        },
        {
          heading: "What should I do?",
          text: "Any new or unusual change should be evaluated by a healthcare professional. These changes do not necessarily mean cancer, and the absence of pain does not make them unimportant."
        }
      ]
    }
  },

  screening: {
    ar: {
      title: "الكشف المبكر والفحوصات",
      intro: "هناك فرق بين ملاحظة التغيرات والفحوصات الطبية الدورية.",

      sections: [
        {
          heading: "ما معنى الكشف المبكر؟",
          text: "الكشف المبكر يعني اكتشاف المرض في مرحلة مبكرة، مما قد يساعد على تحسين فرص العلاج."
        },
        {
          heading: "ما هو الفحص الدوري؟",
          text: "الفحص الدوري يُستخدم للبحث عن علامات المرض لدى أشخاص لا تظهر عليهم أعراض، وفقًا للإرشادات الطبية المناسبة."
        },
        {
          heading: "هل يوجد فحص واحد مناسب للجميع؟",
          text: "لا. تختلف الفحوصات ومواعيدها حسب العمر وعوامل الخطر والإرشادات الطبية المحلية. لذلك يجب الرجوع إلى مختص صحي لتحديد المناسب."
        }
      ]
    },

    en: {
      title: "Early detection and screening",
      intro: "There is a difference between noticing changes and medical screening.",

      sections: [
        {
          heading: "What is early detection?",
          text: "Early detection means finding disease at an early stage, which may improve treatment outcomes."
        },
        {
          heading: "What is screening?",
          text: "Screening looks for signs of disease in people who do not have symptoms, according to appropriate medical guidelines."
        },
        {
          heading: "Is one screening schedule right for everyone?",
          text: "No. Tests and timing vary according to age, risk factors, and local medical guidelines. A healthcare professional can help determine what is appropriate."
        }
      ]
    }
  },

  prevention: {
    ar: {
      title: "عوامل الخطر وتقليلها",
      intro: "بعض العوامل قد تؤثر في احتمالية الإصابة، لكن لا يمكن التحكم في جميعها.",

      sections: [
        {
          heading: "ما عوامل الخطر؟",
          text: "هي عوامل قد تؤثر في احتمالية الإصابة بالمرض. بعضها مرتبط بالعمر والتاريخ العائلي وعوامل بيولوجية أخرى."
        },
        {
          heading: "هل يمكن تغيير كل عوامل الخطر؟",
          text: "لا. توجد عوامل لا يمكن تغييرها، وأخرى ترتبط بالعادات ونمط الحياة."
        },
        {
          heading: "هل يمكن ضمان الوقاية؟",
          text: "لا توجد طريقة تضمن منع الإصابة تمامًا. قد يساعد النشاط البدني وتجنب التبغ واتباع عادات صحية في تقليل بعض المخاطر، لكن ذلك لا يلغي الحاجة إلى الوعي والفحوصات المناسبة."
        }
      ]
    },

    en: {
      title: "Risk factors and risk reduction",
      intro: "Some factors may affect risk, but not all of them can be changed.",

      sections: [
        {
          heading: "What are risk factors?",
          text: "Risk factors are things that may affect the likelihood of developing a disease. Some are related to age, family history, and other biological factors."
        },
        {
          heading: "Can all risk factors be changed?",
          text: "No. Some factors cannot be changed, while others are related to habits and lifestyle."
        },
        {
          heading: "Can prevention be guaranteed?",
          text: "No method guarantees complete prevention. Physical activity, avoiding tobacco, and healthy habits may reduce some risks, but they do not remove the need for awareness and appropriate screening."
        }
      ]
    }
  }
};

// ========================================
// 7. أسئلة القياس القبلي والبعدي
// ========================================

// كل سؤال له صياغة عربية وإنجليزية.
// الأسئلة القبلية والبعدية مختلفة، لكنها تقيس
// المفاهيم نفسها تقريبًا.

function makeQuestion(
  arQuestion,
  enQuestion,
  arAnswers,
  enAnswers,
  correct,
  arExplanation,
  enExplanation
) {
  return {
    question: {
      ar: arQuestion,
      en: enQuestion
    },

    answers: {
      ar: arAnswers,
      en: enAnswers
    },

    correct,

    explanation: {
      ar: arExplanation,
      en: enExplanation
    }
  };
}

const assessments = {

  basics: {

    pre: [
      makeQuestion(
        "ما الذي يحدث في سرطان الثدي؟",
        "What happens in breast cancer?",
        [
          "تنمو بعض الخلايا بصورة غير طبيعية",
          "تتوقف كل خلايا الجسم عن العمل",
          "لا يحدث أي تغير في الخلايا"
        ],
        [
          "Some cells grow abnormally",
          "All body cells stop working",
          "No changes occur in cells"
        ],
        0,
        "قد يحدث سرطان الثدي عندما تنمو بعض الخلايا بصورة غير طبيعية.",
        "Breast cancer can develop when some cells grow abnormally."
      ),

      makeQuestion(
        "هل كل كتلة في الثدي تكون سرطانية؟",
        "Is every breast lump cancerous?",
        ["نعم", "لا", "لا أعرف"],
        ["Yes", "No", "I don't know"],
        1,
        "توجد كتل حميدة وغير سرطانية أيضًا.",
        "Some breast lumps are benign and non-cancerous."
      ),

      makeQuestion(
        "هل يمكن تحديد طبيعة الكتلة باللمس فقط؟",
        "Can a lump be identified by touch alone?",
        ["نعم", "لا", "أحيانًا بشكل مؤكد"],
        ["Yes", "No", "Sometimes with certainty"],
        1,
        "لا يمكن تحديد طبيعة الكتلة باللمس وحده، ويحتاج الأمر إلى تقييم طبي.",
        "Touch alone cannot determine the nature of a lump. Medical evaluation is needed."
      )
    ],

    post: [
      makeQuestion(
        "ما الوصف الأقرب لسرطان الثدي؟",
        "Which statement best describes breast cancer?",
        [
          "نمو غير طبيعي لبعض خلايا الثدي",
          "مرض يصيب العظام فقط",
          "تغير طبيعي يحدث لكل النساء"
        ],
        [
          "Abnormal growth of some breast cells",
          "A disease affecting only bones",
          "A normal change in all women"
        ],
        0,
        "سرطان الثدي يرتبط بالنمو غير الطبيعي لبعض خلايا الثدي.",
        "Breast cancer involves abnormal growth of some breast cells."
      ),

      makeQuestion(
        "إذا ظهرت كتلة، هل يعني ذلك بالضرورة وجود سرطان؟",
        "Does finding a lump necessarily mean cancer?",
        ["نعم", "لا", "لا يمكن معرفة ذلك دون تقييم"],
        ["Yes", "No", "It needs evaluation"],
        2,
        "لا يمكن تحديد طبيعة الكتلة دون تقييم طبي مناسب.",
        "A lump needs appropriate medical evaluation to determine its nature."
      ),

      makeQuestion(
        "ما التصرف الأنسب عند ملاحظة كتلة جديدة؟",
        "What is the appropriate response to a new lump?",
        [
          "تجاهلها",
          "محاولة تشخيصها باللمس",
          "طلب تقييم من مختص صحي"
        ],
        [
          "Ignore it",
          "Try to diagnose it by touch",
          "Seek evaluation from a healthcare professional"
        ],
        2,
        "التقييم الطبي هو الطريقة المناسبة لفحص أي كتلة جديدة.",
        "Medical evaluation is the appropriate way to assess a new lump."
      )
    ]
  },

  signs: {

    pre: [
      makeQuestion(
        "أي مما يلي قد يكون تغيرًا يستحق الانتباه؟",
        "Which of these may be a change worth noticing?",
        [
          "ظهور كتلة جديدة",
          "تغير لون الشعر",
          "الشعور بالجوع"
        ],
        [
          "A new lump",
          "A change in hair color",
          "Feeling hungry"
        ],
        0,
        "ظهور كتلة جديدة من التغيرات التي تستحق التقييم.",
        "A new lump is a change that deserves evaluation."
      ),

      makeQuestion(
        "هل غياب الألم يعني أن التغير غير مهم؟",
        "Does the absence of pain mean a change is unimportant?",
        ["نعم", "لا", "لا أعرف"],
        ["Yes", "No", "I don't know"],
        1,
        "بعض التغيرات قد لا يصاحبها ألم.",
        "Some changes may not cause pain."
      ),

      makeQuestion(
        "ماذا ينبغي فعله عند ملاحظة تغير جديد وغير معتاد؟",
        "What should someone do after noticing a new unusual change?",
        [
          "تجاهله دائمًا",
          "استشارة مختص صحي",
          "الاعتماد على التخمين"
        ],
        [
          "Always ignore it",
          "Consult a healthcare professional",
          "Rely on guessing"
        ],
        1,
        "التغيرات الجديدة وغير المعتادة تستحق التقييم الطبي.",
        "New and unusual changes deserve medical evaluation."
      )
    ],

    post: [
      makeQuestion(
        "أي تغير من التالي يستحق التقييم الطبي؟",
        "Which change deserves medical evaluation?",
        [
          "كتلة جديدة في الثدي",
          "تغير في طول الشعر",
          "تغير في لون العين"
        ],
        [
          "A new breast lump",
          "A change in hair length",
          "A change in eye color"
        ],
        0,
        "الكتلة الجديدة من التغيرات التي ينبغي تقييمها.",
        "A new breast lump should be evaluated."
      ),

      makeQuestion(
        "هل يمكن أن يحدث تغير مهم دون الشعور بألم؟",
        "Can an important change occur without pain?",
        ["نعم", "لا", "مستحيل"],
        ["Yes", "No", "Impossible"],
        0,
        "عدم وجود الألم لا يعني أن التغير غير مهم.",
        "The absence of pain does not mean a change is unimportant."
      ),

      makeQuestion(
        "هل تعني العلامات المذكورة بالضرورة الإصابة بالسرطان؟",
        "Do the listed changes necessarily mean cancer?",
        [
          "نعم دائمًا",
          "لا، وتحتاج إلى تقييم طبي",
          "لا تحتاج إلى اهتمام"
        ],
        [
          "Yes, always",
          "No, they need medical evaluation",
          "They need no attention"
        ],
        1,
        "هذه العلامات لا تثبت الإصابة، لكنها تستحق التقييم من مختص.",
        "These changes do not prove cancer, but they deserve professional evaluation."
      )
    ]
  },

  screening: {

    pre: [
      makeQuestion(
        "ما الهدف الأساسي من الكشف المبكر؟",
        "What is the main purpose of early detection?",
        [
          "اكتشاف المرض في مرحلة مبكرة",
          "ضمان عدم الإصابة",
          "استبدال العلاج"
        ],
        [
          "Finding disease at an early stage",
          "Guaranteeing no one gets the disease",
          "Replacing treatment"
        ],
        0,
        "الكشف المبكر يهدف إلى العثور على المرض في مرحلة مبكرة.",
        "Early detection aims to find disease at an early stage."
      ),

      makeQuestion(
        "هل الفحص الدوري مخصص فقط لمن لديها أعراض؟",
        "Is screening only for people who have symptoms?",
        ["نعم", "لا", "لا أعرف"],
        ["Yes", "No", "I don't know"],
        1,
        "الفحص الدوري قد يُستخدم لدى أشخاص لا تظهر عليهم أعراض.",
        "Screening may be used for people who do not have symptoms."
      ),

      makeQuestion(
        "هل مواعيد الفحوصات واحدة لجميع الأعمار؟",
        "Are screening schedules the same for every age?",
        ["نعم", "لا", "لا أعرف"],
        ["Yes", "No", "I don't know"],
        1,
        "تختلف التوصيات حسب العمر وعوامل الخطر والإرشادات المحلية.",
        "Recommendations vary by age, risk factors, and local guidelines."
      )
    ],

    post: [
      makeQuestion(
        "ما الفائدة المحتملة من اكتشاف المرض مبكرًا؟",
        "What is a potential benefit of finding disease early?",
        [
          "تحسين فرص التعامل مع المرض",
          "ضمان الشفاء في كل الحالات",
          "إلغاء الحاجة إلى الطبيب"
        ],
        [
          "Improving the chances of managing the disease",
          "Guaranteeing recovery in every case",
          "Removing the need for a doctor"
        ],
        0,
        "قد يساعد الاكتشاف المبكر على تحسين فرص التعامل مع المرض.",
        "Early detection may improve the chances of managing the disease."
      ),

      makeQuestion(
        "لمن قد يُجرى الفحص الدوري؟",
        "Who may undergo screening?",
        [
          "فقط لمن لديها أعراض",
          "أشخاص لا تظهر عليهم أعراض وفق الإرشادات",
          "كل شخص بنفس الجدول"
        ],
        [
          "Only people with symptoms",
          "People without symptoms according to guidelines",
          "Everyone on the same schedule"
        ],
        1,
        "الفحص الدوري قد يُستخدم لدى أشخاص لا تظهر عليهم أعراض.",
        "Screening may be used for people without symptoms."
      ),

      makeQuestion(
        "من الذي يساعد في تحديد الفحص المناسب ومواعيده؟",
        "Who helps determine the appropriate screening and timing?",
        [
          "التخمين الشخصي",
          "الإعلانات",
          "مختص صحي وفق الإرشادات"
        ],
        [
          "Personal guessing",
          "Advertisements",
          "A healthcare professional following guidelines"
        ],
        2,
        "تحديد الفحص المناسب يعتمد على العمر وعوامل الخطر والإرشادات الطبية.",
        "Appropriate screening depends on age, risk factors, and medical guidelines."
      )
    ]
  },

  prevention: {

    pre: [
      makeQuestion(
        "هل كل عوامل خطر سرطان الثدي قابلة للتغيير؟",
        "Can all breast cancer risk factors be changed?",
        ["نعم", "لا", "لا أعرف"],
        ["Yes", "No", "I don't know"],
        1,
        "بعض عوامل الخطر لا يمكن تغييرها.",
        "Some risk factors cannot be changed."
      ),

      makeQuestion(
        "أي مما يلي قد يرتبط بعوامل خطر المرض؟",
        "Which of these may be associated with risk factors?",
        [
          "العمر والتاريخ العائلي",
          "لون الملابس",
          "نوع الهاتف"
        ],
        [
          "Age and family history",
          "Clothing color",
          "Phone type"
        ],
        0,
        "العمر والتاريخ العائلي من العوامل المرتبطة باحتمالية الإصابة.",
        "Age and family history are associated with risk."
      ),

      makeQuestion(
        "هل يضمن نمط الحياة الصحي منع الإصابة تمامًا؟",
        "Does a healthy lifestyle guarantee complete prevention?",
        ["نعم", "لا", "لا أعرف"],
        ["Yes", "No", "I don't know"],
        1,
        "لا توجد طريقة تضمن منع الإصابة تمامًا.",
        "No method guarantees complete prevention."
      )
    ],

    post: [
      makeQuestion(
        "أي عبارة صحيحة عن عوامل الخطر؟",
        "Which statement about risk factors is correct?",
        [
          "كلها يمكن تغييرها",
          "بعضها لا يمكن تغييره",
          "لا ترتبط باحتمالية المرض"
        ],
        [
          "All can be changed",
          "Some cannot be changed",
          "They are unrelated to disease likelihood"
        ],
        1,
        "هناك عوامل غير قابلة للتغيير، مثل العمر.",
        "Some factors, such as age, cannot be changed."
      ),

      makeQuestion(
        "ما التصرف الذي قد يساعد على تقليل بعض المخاطر؟",
        "Which action may help reduce some risks?",
        [
          "تجنب التبغ واتباع عادات صحية",
          "إهمال الصحة",
          "تجاهل الإرشادات الطبية"
        ],
        [
          "Avoiding tobacco and following healthy habits",
          "Neglecting health",
          "Ignoring medical guidance"
        ],
        0,
        "قد تساعد بعض العادات الصحية في تقليل بعض المخاطر، دون ضمان الوقاية.",
        "Some healthy habits may reduce certain risks, without guaranteeing prevention."
      ),

      makeQuestion(
        "هل يمكن ضمان عدم الإصابة باتباع عادات صحية؟",
        "Can healthy habits guarantee that someone will never develop breast cancer?",
        [
          "نعم",
          "لا",
          "نعم في كل الحالات"
        ],
        [
          "Yes",
          "No",
          "Yes, in every case"
        ],
        1,
        "العادات الصحية لا تضمن منع الإصابة تمامًا.",
        "Healthy habits cannot guarantee complete prevention."
      )
    ]
  }
};

// ========================================
// 8. حفظ النتائج واسترجاعها
// ========================================

const RESULTS_KEY = "wiqayaLearningResults";

function getAllResults() {
  try {
    const data = JSON.parse(
      localStorage.getItem(RESULTS_KEY) || "{}"
    );

    return data && typeof data === "object" ? data : {};
  } catch (error) {
    return {};
  }
}

function saveLessonResult(lessonKey, result) {
  try {
    const results = getAllResults();

    if (!Array.isArray(results[lessonKey])) {
      results[lessonKey] = [];
    }

    results[lessonKey].push({
      preScore: result.preScore,
      postScore: result.postScore,
      total: 3,
      date: new Date().toISOString()
    });

    // الاحتفاظ بآخر 20 محاولة لكل درس
    results[lessonKey] = results[lessonKey].slice(-20);

    localStorage.setItem(
      RESULTS_KEY,
      JSON.stringify(results)
    );

    return true;
  } catch (error) {
    console.warn("Could not save results.", error);
    return false;
  }
}

function getLatestResult(lessonKey) {
  const results = getAllResults();
  const attempts = results[lessonKey];

  if (!Array.isArray(attempts) || attempts.length === 0) {
    return null;
  }

  return attempts[attempts.length - 1];
}

// ========================================
// 9. عرض تقدم المستخدم في المكتبة
// ========================================

function renderLearningProgress() {
  document.querySelectorAll(".learning-card").forEach((card) => {
    const button = card.querySelector("[data-page]");

    if (!button) return;

    const key = button.dataset.page;
    const result = getLatestResult(key);

    let progress = card.querySelector(".learning-progress");

    if (!progress) {
      progress = document.createElement("p");
      progress.className = "learning-progress";
      card.appendChild(progress);
    }

    if (!result) {
      progress.textContent =
        currentLanguage === "ar"
          ? "لم يتم قياس المعرفة بعد"
          : "Knowledge not measured yet";

      return;
    }

    progress.textContent =
      currentLanguage === "ar"
        ? `آخر نتيجة: قبل ${result.preScore}/3 — بعد ${result.postScore}/3`
        : `Latest result: Before ${result.preScore}/3 — After ${result.postScore}/3`;
  });
}

// ========================================
// 10. فتح الدرس
// ========================================

function openLesson(page) {
  if (!learningContent[page] || !assessments[page]) return;

  currentLesson = page;
  lessonStage = "pre";

  currentAssessmentQuestion = 0;
  selectedAssessmentAnswer = null;
  assessmentAnswers = [];

  activeAssessment = assessments[page].pre;

  hideSection(learningSection);
  hideSection(quizSection);

  showSection(lessonSection);

  renderLesson();
}

document.querySelectorAll("[data-page]").forEach((button) => {
  button.addEventListener("click", () => {
    openLesson(button.dataset.page);
  });
});

// ========================================
// 11. شريط تقدم الدرس
// ========================================

function updateLessonProgress(percent) {
  if (lessonProgressBar) {
    lessonProgressBar.style.width = `${percent}%`;
  }
}

// ========================================
// 12. عرض محتوى الدرس
// ========================================

function renderLessonContent() {
  const lesson = getCurrentLessonData();

  if (!lesson || !lessonContent) return;

  lessonContent.innerHTML = "";

  lesson.sections.forEach((section) => {
    const article = document.createElement("article");
    article.className = "lesson-topic";

    const heading = document.createElement("h3");
    heading.textContent = section.heading;

    const paragraph = document.createElement("p");
    paragraph.textContent = section.text;

    article.appendChild(heading);
    article.appendChild(paragraph);

    lessonContent.appendChild(article);
  });

  const continueButton = document.createElement("button");

  continueButton.type = "button";
  continueButton.className = "primary-button";

  continueButton.textContent =
    currentLanguage === "ar"
      ? "انتهيت من الدرس، ابدئي الاختبار البعدي"
      : "Finished? Start the post-test";

  continueButton.addEventListener("click", () => {
    startPostAssessment();
  });

  lessonContent.appendChild(continueButton);
}

// ========================================
// 13. عرض الاختبار القبلي أو البعدي
// ========================================

function renderAssessmentQuestion() {
  const question = activeAssessment[currentAssessmentQuestion];

  if (!question) return;

  const lang = currentLanguage;

  if (lessonQuestionTitle) {
    lessonQuestionTitle.textContent =
      lessonStage === "pre"
        ? (lang === "ar" ? "الاختبار القبلي" : "Pre-learning test")
        : (lang === "ar" ? "الاختبار البعدي" : "Post-learning test");
  }

  if (lessonQuestion) {
    lessonQuestion.textContent = question.question[lang];
  }

  if (lessonOptions) {
    lessonOptions.innerHTML = "";
  }

  if (lessonFeedback) {
    lessonFeedback.textContent = "";
    lessonFeedback.className = "lesson-feedback";
  }

  selectedAssessmentAnswer = null;

  if (lessonNext) {
    lessonNext.disabled = true;
    lessonNext.textContent =
      lang === "ar" ? "التالي" : "Next";
  }

  activeAssessment[currentAssessmentQuestion].answers[lang].forEach(
    (answer, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "quiz-answer";
      button.textContent = answer;

      button.addEventListener("click", () => {
        lessonOptions.querySelectorAll("button").forEach((item) => {
          item.classList.remove("selected");
        });

        button.classList.add("selected");

        selectedAssessmentAnswer = index;

        if (lessonFeedback) {
          lessonFeedback.textContent =
            lessonStage === "pre"
              ? (lang === "ar"
                  ? "تم تسجيل إجابتك."
                  : "Your answer has been recorded.")
              : question.explanation[lang];

          lessonFeedback.className =
            "lesson-feedback " +
            (index === question.correct ? "correct" : "incorrect");
        }

        if (lessonNext) {
          lessonNext.disabled = false;
        }
      });

      lessonOptions.appendChild(button);
    }
  );

  if (lessonNumber) {
    lessonNumber.textContent =
      lang === "ar"
        ? `السؤال ${currentAssessmentQuestion + 1} من 3`
        : `Question ${currentAssessmentQuestion + 1} of 3`;
  }

  updateLessonProgress(
    lessonStage === "pre"
      ? 10 + currentAssessmentQuestion * 10
      : 70 + currentAssessmentQuestion * 10
  );
}

// ========================================
// 14. بداية الاختبار البعدي
// ========================================

function startPostAssessment() {
  lessonStage = "post";

  activeAssessment = assessments[currentLesson].post;

  currentAssessmentQuestion = 0;
  selectedAssessmentAnswer = null;
  assessmentAnswers = [];

  hideSection(lessonContent);

  if (lessonHeading) {
    lessonHeading.classList.add("hidden");
  }

  if (lessonQuiz) {
    lessonQuiz.classList.remove("hidden");
  }

  renderAssessmentQuestion();

  if (lessonSection) {
    lessonSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

// ========================================
// 15. حساب الدرجات
// ========================================

function calculateScore(answers, questionsList) {
  let score = 0;

  answers.forEach((answer, index) => {
    if (
      answer === questionsList[index].correct
    ) {
      score++;
    }
  });

  return score;
}

function getPercentage(score, total) {
  return Math.round((score / total) * 100);
}

// ========================================
// 16. الانتقال في الاختبار
// ========================================

function handleAssessmentNext() {
  if (selectedAssessmentAnswer === null) return;

  assessmentAnswers[currentAssessmentQuestion] =
    selectedAssessmentAnswer;

  currentAssessmentQuestion++;

  if (currentAssessmentQuestion < activeAssessment.length) {
    renderAssessmentQuestion();
    return;
  }

  if (lessonStage === "pre") {
    finishPreAssessment();
  } else if (lessonStage === "post") {
    finishPostAssessment();
  }
}

// ========================================
// 17. انتهاء الاختبار القبلي
// ========================================

function finishPreAssessment() {
  const score = calculateScore(
    assessmentAnswers,
    activeAssessment
  );

  lessonStage = "preResult";

  if (lessonNumber) {
    lessonNumber.textContent =
      currentLanguage === "ar"
        ? "اكتمل الاختبار القبلي"
        : "Pre-test completed";
  }

  if (lessonQuestionTitle) {
    lessonQuestionTitle.textContent =
      currentLanguage === "ar"
        ? "تم تسجيل معرفتك الحالية"
        : "Your current knowledge has been recorded";
  }

  if (lessonQuestion) {
    lessonQuestion.textContent =
      currentLanguage === "ar"
        ? "الآن اقرئي الدرس بهدوء، ثم أجيبي عن اختبار جديد لقياس ما تعلمتِه."
        : "Now study the lesson carefully, then answer a new test to measure what you learned.";
  }

  if (lessonOptions) {
    lessonOptions.innerHTML = "";
  }

  if (lessonFeedback) {
    lessonFeedback.textContent =
      currentLanguage === "ar"
        ? "لن نعرض الإجابات الصحيحة الآن حتى لا يؤثر ذلك في قياس التعلم بعد الدرس."
        : "Correct answers are not shown now, so the post-test can measure learning more fairly.";
  }

  if (lessonNext) {
    lessonNext.disabled = false;

    lessonNext.textContent =
      currentLanguage === "ar"
        ? "ابدئي الدرس"
        : "Start lesson";
  }

  window.wiqayaPreScore = score;

  updateLessonProgress(30);
}

// ========================================
// 18. عرض مرحلة القراءة
// ========================================

function startReadingStage() {
  lessonStage = "reading";

  const lesson = getCurrentLessonData();

  if (!lesson) return;

  if (lessonHeading) {
    lessonHeading.classList.remove("hidden");
  }

  if (lessonQuiz) {
    lessonQuiz.classList.add("hidden");
  }

  if (lessonContent) {
    lessonContent.classList.remove("hidden");
  }

  setText(lessonTitle, lesson.title);
  setText(lessonIntro, lesson.intro);

  renderLessonContent();

  if (lessonNumber) {
    const index = getLessonKeys().indexOf(currentLesson) + 1;

    lessonNumber.textContent =
      currentLanguage === "ar"
        ? `الدرس ${index} من 4`
        : `Lesson ${index} of 4`;
  }

  updateLessonProgress(50);

  if (lessonContent) {
    lessonContent.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

// ========================================
// 19. نتيجة الاختبار البعدي
// ========================================

function finishPostAssessment() {
  const preScore = window.wiqayaPreScore || 0;

  const postScore = calculateScore(
    assessmentAnswers,
    activeAssessment
  );

  const total = activeAssessment.length;

  const prePercentage = getPercentage(preScore, total);
  const postPercentage = getPercentage(postScore, total);

  const difference = postPercentage - prePercentage;

  saveLessonResult(currentLesson, {
    preScore,
    postScore
  });

  lessonStage = "result";

  if (lessonNumber) {
    lessonNumber.textContent =
      currentLanguage === "ar"
        ? "تقرير التعلّم"
        : "Learning report";
  }

  if (lessonQuestionTitle) {
    lessonQuestionTitle.textContent =
      currentLanguage === "ar"
        ? "نتيجة رحلتك التعليمية"
        : "Your learning results";
  }

  if (lessonQuestion) {
    lessonQuestion.textContent =
      currentLanguage === "ar"
        ? `قبل الدرس: ${preScore} من ${total} (${prePercentage}%)`
        : `Before the lesson: ${preScore} out of ${total} (${prePercentage}%)`;
  }

  if (lessonOptions) {
    lessonOptions.innerHTML = "";

    const resultLine = document.createElement("p");

    resultLine.textContent =
      currentLanguage === "ar"
        ? `بعد الدرس: ${postScore} من ${total} (${postPercentage}%)`
        : `After the lesson: ${postScore} out of ${total} (${postPercentage}%)`;

    lessonOptions.appendChild(resultLine);

    const differenceLine = document.createElement("p");

    if (currentLanguage === "ar") {
      if (difference > 0) {
        differenceLine.textContent =
          `تحسن بمقدار ${difference} نقطة مئوية.`;
      } else if (difference < 0) {
        differenceLine.textContent =
          `انخفضت النتيجة بمقدار ${Math.abs(difference)} نقطة مئوية. يمكنك مراجعة الدرس والمحاولة مجددًا.`;
      } else {
        differenceLine.textContent =
          "لم تتغير النتيجة بين الاختبارين. يمكنك مراجعة الدرس والمحاولة مجددًا.";
      }
    } else {
      if (difference > 0) {
        differenceLine.textContent =
          `An improvement of ${difference} percentage points.`;
      } else if (difference < 0) {
        differenceLine.textContent =
          `The score decreased by ${Math.abs(difference)} percentage points. You can review the lesson and try again.`;
      } else {
        differenceLine.textContent =
          "The score did not change. You can review the lesson and try again.";
      }
    }

    lessonOptions.appendChild(differenceLine);
  }

  if (lessonFeedback) {
    lessonFeedback.textContent =
      currentLanguage === "ar"
        ? "هذه النتيجة تقيس أداءك في أسئلة تعليمية قصيرة، ولا تقيس حالتك الصحية أو مستوى الوقاية."
        : "This result measures performance on short educational questions. It does not measure your health or level of prevention.";
  }

  if (lessonNext) {
    lessonNext.disabled = false;

    lessonNext.textContent =
      currentLanguage === "ar"
        ? "العودة إلى المكتبة"
        : "Return to library";
  }

  updateLessonProgress(100);

  renderLearningProgress();
}

// ========================================
// 20. عرض الدرس حسب المرحلة الحالية
// ========================================

function renderLesson() {
  if (!currentLesson || !learningContent[currentLesson]) return;

  const lesson = getCurrentLessonData();

  if (lessonHeading) {
    lessonHeading.classList.remove("hidden");
  }

  if (lessonContent) {
    lessonContent.classList.add("hidden");
  }

  if (lessonQuiz) {
    lessonQuiz.classList.remove("hidden");
  }

  if (lessonStage === "pre" || lessonStage === "post") {
    renderAssessmentQuestion();
    return;
  }

  if (lessonStage === "preResult") {
    finishPreAssessmentDisplay();
    return;
  }

  if (lessonStage === "reading") {
    startReadingStage();
    return;
  }

  if (lessonStage === "result") {
    // إعادة عرض النتيجة عند تغيير اللغة
    showSavedSessionResult();
  }
}

// ========================================
// 21. عرض نتيجة الاختبار القبلي
// ========================================

function finishPreAssessmentDisplay() {
  if (lessonNumber) {
    lessonNumber.textContent =
      currentLanguage === "ar"
        ? "اكتمل الاختبار القبلي"
        : "Pre-test completed";
  }

  setText(
    lessonQuestionTitle,
    currentLanguage === "ar"
      ? "تم تسجيل معرفتك الحالية"
      : "Your current knowledge has been recorded"
  );

  setText(
    lessonQuestion,
    currentLanguage === "ar"
      ? "الآن اقرئي الدرس، ثم أجيبي عن اختبار جديد لقياس ما تعلمتِه."
      : "Now study the lesson, then answer a new test to measure what you learned."
  );

  if (lessonOptions) lessonOptions.innerHTML = "";

  setText(
    lessonFeedback,
    currentLanguage === "ar"
      ? "الإجابات الصحيحة لن تظهر قبل مرحلة التعلم."
      : "Correct answers will not be shown before the learning stage."
  );

  if (lessonNext) {
    lessonNext.disabled = false;
    lessonNext.textContent =
      currentLanguage === "ar" ? "ابدئي الدرس" : "Start lesson";
  }

  updateLessonProgress(30);
}

// ========================================
// 22. إعادة عرض النتيجة بعد تغيير اللغة
// ========================================

function showSavedSessionResult() {
  const preScore = window.wiqayaPreScore || 0;
  const postScore = window.wiqayaPostScore || 0;

  const total = 3;

  const prePercentage = getPercentage(preScore, total);
  const postPercentage = getPercentage(postScore, total);
  const difference = postPercentage - prePercentage;

  setText(
    lessonNumber,
    currentLanguage === "ar" ? "تقرير التعلّم" : "Learning report"
  );

  setText(
    lessonQuestionTitle,
    currentLanguage === "ar"
      ? "نتيجة رحلتك التعليمية"
      : "Your learning results"
  );

  setText(
    lessonQuestion,
    currentLanguage === "ar"
      ? `قبل الدرس: ${preScore} من 3 (${prePercentage}%)`
      : `Before: ${preScore} out of 3 (${prePercentage}%)`
  );

  if (lessonOptions) {
    lessonOptions.innerHTML = "";

    const line = document.createElement("p");

    line.textContent =
      currentLanguage === "ar"
        ? `بعد الدرس: ${postScore} من 3 (${postPercentage}%)`
        : `After: ${postScore} out of 3 (${postPercentage}%)`;

    lessonOptions.appendChild(line);

    const change = document.createElement("p");

    change.textContent =
      currentLanguage === "ar"
        ? `التغير في النتيجة: ${difference > 0 ? "+" : ""}${difference} نقطة مئوية`
        : `Score change: ${difference > 0 ? "+" : ""}${difference} percentage points`;

    lessonOptions.appendChild(change);
  }

  setText(
    lessonFeedback,
    currentLanguage === "ar"
      ? "هذه نتيجة تعليمية وليست تقييمًا صحيًا."
      : "This is an educational result, not a health assessment."
  );

  if (lessonNext) {
    lessonNext.disabled = false;
    lessonNext.textContent =
      currentLanguage === "ar" ? "العودة إلى المكتبة" : "Return to library";
  }
}

// ========================================
// 23. زر الانتقال بين مراحل الدرس
// ========================================

if (lessonNext) {
  lessonNext.addEventListener("click", () => {
    if (lessonNext.disabled) return;

    if (lessonStage === "pre") {
      handleAssessmentNext();
      return;
    }

    if (lessonStage === "post") {
      handleAssessmentNext();
      return;
    }

    if (lessonStage === "preResult") {
      startReadingStage();
      return;
    }

    if (lessonStage === "result") {
      returnToLibrary();
    }
  });
}

// ========================================
// 24. العودة إلى المكتبة
// ========================================

function returnToLibrary() {
  hideSection(lessonSection);
  hideSection(quizSection);

  showSection(learningSection);

  currentLesson = "";
  lessonStage = "pre";

  renderLearningProgress();

  if (learningSection) {
    learningSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

if (backToLibrary) {
  backToLibrary.addEventListener("click", returnToLibrary);
}

// ========================================
// 25. الاختبار العام الموجود في المكتبة
// ========================================

const questions = {
  ar: [
    {
      question: "هل كل كتلة في الثدي تعني الإصابة بالسرطان؟",
      answers: ["نعم", "لا", "لست متأكدة"],
      correct: 1
    },
    {
      question: "هل عدم وجود ألم يعني أن التغير غير مهم؟",
      answers: ["نعم", "لا", "لست متأكدة"],
      correct: 1
    },
    {
      question: "هل يمكن أن تصاب امرأة بسرطان الثدي دون وجود تاريخ عائلي؟",
      answers: ["نعم", "لا", "لست متأكدة"],
      correct: 0
    },
    {
      question: "هل تختلف مواعيد الفحوصات حسب العمر وعوامل الخطر؟",
      answers: ["نعم", "لا", "لست متأكدة"],
      correct: 0
    },
    {
      question: "هل التوعية الذاتية تغني عن الفحوصات الطبية الموصى بها؟",
      answers: ["نعم", "لا", "لست متأكدة"],
      correct: 1
    }
  ],

  en: [
    {
      question: "Does every breast lump mean cancer?",
      answers: ["Yes", "No", "Not sure"],
      correct: 1
    },
    {
      question: "Does having no pain mean a change is unimportant?",
      answers: ["Yes", "No", "Not sure"],
      correct: 1
    },
    {
      question: "Can someone develop breast cancer without a family history?",
      answers: ["Yes", "No", "Not sure"],
      correct: 0
    },
    {
      question: "Can screening schedules vary by age and risk factors?",
      answers: ["Yes", "No", "Not sure"],
      correct: 0
    },
    {
      question: "Can breast self-awareness replace recommended screening?",
      answers: ["Yes", "No", "Not sure"],
      correct: 1
    }
  ]
};

let currentQuestion = 0;
let selectedAnswer = null;
let score = 0;
let quizFinished = false;

const quizProgress = $("quizProgress");
const quizQuestion = $("quizQuestion");
const quizAnswers = $("quizAnswers");
const nextQuestionBtn = $("nextQuestionBtn");

// ========================================
// 26. عرض أسئلة الاختبار العام
// ========================================

function renderQuestion() {
  const list = questions[currentLanguage];

  if (!list || !quizQuestion || !quizAnswers || !nextQuestionBtn) {
    return;
  }

  selectedAnswer = null;
  quizFinished = false;

  const question = list[currentQuestion];

  if (!question) return;

  setText(
    quizProgress,
    currentLanguage === "ar"
      ? `السؤال ${currentQuestion + 1} من ${list.length}`
      : `Question ${currentQuestion + 1} of ${list.length}`
  );

  setText(quizQuestion, question.question);

  quizAnswers.innerHTML = "";

  nextQuestionBtn.disabled = true;

  nextQuestionBtn.textContent =
    currentLanguage === "ar" ? "التالي" : "Next";

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "quiz-answer";
    button.textContent = answer;

    button.addEventListener("click", () => {
      quizAnswers.querySelectorAll(".quiz-answer").forEach((item) => {
        item.classList.remove("selected");
      });

      button.classList.add("selected");

      selectedAnswer = index;
      nextQuestionBtn.disabled = false;
    });

    quizAnswers.appendChild(button);
  });
}

// ========================================
// 27. نتيجة الاختبار العام
// ========================================

function showQuizResult() {
  const total = questions[currentLanguage].length;

  quizFinished = true;

  setText(
    quizProgress,
    currentLanguage === "ar" ? "انتهى الاختبار" : "Quiz completed"
  );

  setText(
    quizQuestion,
    currentLanguage === "ar"
      ? `نتيجتك ${score} من ${total}`
      : `Your score: ${score} out of ${total}`
  );

  quizAnswers.innerHTML = "";

  const message = document.createElement("p");

  message.textContent =
    currentLanguage === "ar"
      ? "هذا اختبار تعليمي لقياس المعلومات، وليس تقييمًا لحالتك الصحية."
      : "This is an educational quiz, not a health assessment.";

  quizAnswers.appendChild(message);

  nextQuestionBtn.textContent =
    currentLanguage === "ar" ? "إعادة الاختبار" : "Try again";

  nextQuestionBtn.disabled = false;
}

// ========================================
// 28. التنقل في الاختبار العام
// ========================================

if (nextQuestionBtn) {
  nextQuestionBtn.addEventListener("click", () => {

    if (quizFinished) {
      currentQuestion = 0;
      score = 0;
      selectedAnswer = null;

      renderQuestion();
      return;
    }

    if (selectedAnswer === null) return;

    const list = questions[currentLanguage];

    if (selectedAnswer === list[currentQuestion].correct) {
      score++;
    }

    currentQuestion++;

    if (currentQuestion < list.length) {
      renderQuestion();
    } else {
      showQuizResult();
    }
  });
}

// ========================================
// 29. الترجمة
// ========================================

const translations = {
  ar: {
    start: "ابدئي رحلة المعرفة",
    eyebrow: "المعرفة المبكرة تصنع فرقًا",
    title: "صحتك تستحق المعرفة والاهتمام",
    intro: "مساحة توعوية تساعدك على فهم سرطان الثدي، والتعرف على العلامات المهمة، ومعرفة مصادر المعلومات الطبية الموثوقة.",

    audienceTitle: "لمن تريدين معرفة هذه المعلومات؟",
    audienceIntro: "اختاري السياق الذي يناسبك لنرتب لك المحتوى. هذا الاختيار لا يُستخدم لتقييم حالتك الصحية.",

    audience: ["لنَفسي", "لأمي", "لأختي", "لعائلتي", "للمعرفة العامة"],

    library: "مكتبة المعرفة",
    libraryTitle: "ابدئي بالفهم الصحيح",
    libraryIntro: "اختاري موضوعًا للتعرف عليه خطوة بخطوة.",

    cards: [
      "ما هو سرطان الثدي؟",
      "العلامات التي تستحق الانتباه",
      "الكشف المبكر والفحوصات",
      "عوامل الخطر وتقليلها"
    ],

    discover: "ابدئي الدرس ←",

    quiz: "اختبري معلوماتك",
    quizTitle: "ماذا تعرفين بالفعل؟",
    quizIntro: "أسئلة تعليمية قصيرة تساعدك على اكتشاف معلوماتك السابقة.",

    sources: "مصادر طبية موثوقة",
    sourcesIntro: "نعتمد على جهات طبية معروفة، ونشجعك على الرجوع إليها.",

    disclaimerTitle: "تنبيه مهم",
    disclaimer: "وِقاية تطبيق توعوي وتعليمي فقط، وليس أداة للتشخيص أو تحديد احتمالية الإصابة أو وصف العلاج. ظهور أي تغير جديد أو غير معتاد يستدعي استشارة مختص صحي. وتختلف مواعيد الفحوصات المناسبة حسب العمر وعوامل الخطر والإرشادات الطبية المحلية.",

    hotline: "في مصر، يمكن التواصل مع المبادرة الرئاسية لصحة المرأة عبر الخط الساخن 15335.",

    footer: "المعرفة المبكرة تصنع فرقًا."
  },

  en: {
    start: "Start learning",
    eyebrow: "Early knowledge makes a difference",
    title: "Your health deserves knowledge and care",
    intro: "An educational space to understand breast cancer, recognize important changes, and find reliable medical information.",

    audienceTitle: "Who are you learning for?",
    audienceIntro: "Choose a context to organize the content. This choice is not used to assess your health.",

    audience: ["Myself", "My mother", "My sister", "My family", "General knowledge"],

    library: "Knowledge Library",
    libraryTitle: "Start with the right knowledge",
    libraryIntro: "Choose a topic to explore step by step.",

    cards: [
      "What is breast cancer?",
      "Changes worth noticing",
      "Early detection and screening",
      "Risk factors and risk reduction"
    ],

    discover: "Start lesson →",

    quiz: "Test your knowledge",
    quizTitle: "What do you already know?",
    quizIntro: "Short educational questions to explore your current knowledge.",

    sources: "Trusted medical sources",
    sourcesIntro: "We use recognized medical organizations and encourage you to explore their information.",

    disclaimerTitle: "Important notice",
    disclaimer: "WIQAYA is an educational application only. It does not diagnose, assess personal risk, or prescribe treatment. Any new or unusual change should be evaluated by a healthcare professional. Screening schedules vary by age, risk factors, and local medical guidelines.",

    hotline: "In Egypt, the Presidential Initiative for Women's Health can be reached at 15335.",

    footer: "Early knowledge makes a difference."
  }
};

// ========================================
// 30. تحديث اللغة
// ========================================

function updateLanguage() {
  const t = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir =
    currentLanguage === "ar" ? "rtl" : "ltr";

  if (languageBtn) {
    languageBtn.textContent =
      currentLanguage === "ar" ? "EN" : "AR";
  }

  if (startBtn) {
    startBtn.innerHTML =
      `${t.start} <span>${currentLanguage === "ar" ? "←" : "→"}</span>`;
  }

  setText(
    document.querySelector(".hero .eyebrow"),
    t.eyebrow
  );

  const heroTitle = document.querySelector(".hero h1");

  if (heroTitle) {
    heroTitle.innerHTML =
      currentLanguage === "ar"
        ? "صحتك تستحق<br><span>المعرفة والاهتمام</span>"
        : "Your health deserves<br><span>knowledge and care</span>";
  }

  setText(document.querySelector(".hero-content > p"), t.intro);

  setText(
    document.querySelector("#audienceSection .section-heading h2"),
    t.audienceTitle
  );

  setText(
    document.querySelector("#audienceSection .section-heading p"),
    t.audienceIntro
  );

  document.querySelectorAll(".audience-card strong").forEach((element, index) => {
    if (t.audience[index]) {
      element.textContent = t.audience[index];
    }
  });

  setText(
    document.querySelector("#learningSection .section-heading .eyebrow"),
    t.library
  );

  setText(
    document.querySelector("#learningSection .section-heading h2"),
    t.libraryTitle
  );

  setText(
    document.querySelector("#learningSection .section-heading p"),
    t.libraryIntro
  );

  document.querySelectorAll(".learning-card h3").forEach((element, index) => {
    if (t.cards[index]) {
      element.textContent = t.cards[index];
    }
  });

  document.querySelectorAll(".learning-card .text-button").forEach((button) => {
    button.textContent = t.discover;
  });

  setText(
    document.querySelector("#quizSection .section-heading .eyebrow"),
    t.quiz
  );

  setText(
    document.querySelector("#quizSection .section-heading h2"),
    t.quizTitle
  );

  setText(
    document.querySelector("#quizSection .section-heading p"),
    t.quizIntro
  );

  setText(
    document.querySelector(".sources-section .section-heading .eyebrow"),
    t.sources
  );

  setText(
    document.querySelector(".sources-section .section-heading h2"),
    t.sources
  );

  setText(
    document.querySelector(".sources-section .section-heading p"),
    t.sourcesIntro
  );

  setText(document.querySelector(".disclaimer h3"), t.disclaimerTitle);

  const disclaimerParagraphs = document.querySelectorAll(".disclaimer p");

  if (disclaimerParagraphs[0]) {
    disclaimerParagraphs[0].textContent = t.disclaimer;
  }

  if (disclaimerParagraphs[1]) {
    disclaimerParagraphs[1].textContent = t.hotline;
  }

  setText(
    document.querySelector(".site-footer p:nth-child(2)"),
    t.footer
  );

  renderLearningProgress();

  if (currentLesson) {
    renderLesson();
  }

  if (quizFinished) {
    showQuizResult();
  } else {
    renderQuestion();
  }
}

if (languageBtn) {
  languageBtn.addEventListener("click", () => {
    currentLanguage =
      currentLanguage === "ar" ? "en" : "ar";

    updateLanguage();
  });
}

// ========================================
// 31. تشغيل التطبيق
// ========================================

hideSection(audienceSection);
hideSection(learningSection);
hideSection(quizSection);
hideSection(lessonSection);

renderQuestion();
renderLearningProgress();

// ========================================
// 32. تسجيل Service Worker
// ========================================

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((registration) => {
        console.log(
          "WIQAYA Service Worker registered:",
          registration.scope
        );
      })
      .catch((error) => {
        console.error(
          "WIQAYA Service Worker registration failed:",
          error
        );
      });
  });
}

