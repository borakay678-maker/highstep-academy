import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'EN' | 'RU' | 'KG';

interface TranslationMap {
  [key: string]: {
    EN: string;
    RU: string;
    KG: string;
  };
}

const translations: TranslationMap = {
  mission: {
    EN: "HighStep Academy is a free platform connecting ambitious students with experienced mentors. Our mission is to give every student in Kyrgyzstan access to quality education, regardless of their financial situation.",
    RU: "HighStep Academy — это бесплатная платформа, объединяющая целеустремленных студентов и опытных менторов. Наша цель — дать каждому ученику в Кыргызстане доступ к качественному образованию, независимо от финансовых возможностей.",
    KG: "HighStep Academy — бул билимге суусаган жаштарды жана тажрыйбалуу менторлорду бириктирген акысыз платформа. Биздин максат — Кыргызстандагы ар бир окуучуга, анын жашаган жерине карабастан, сапаттуу билим алууга мүмкүнчүлүк берүү."
  },
  hero_tagline: {
    EN: "Building the future together",
    RU: "Строим будущее вместе",
    KG: "Келечекти бирге курабыз"
  },
  home: { EN: "Home", RU: "Главная", KG: "Башкы" },
  categories: { EN: "Categories", RU: "Категории", KG: "Категориялар" },
  sessions: { EN: "Sessions", RU: "Сессии", KG: "Сессиялар" },
  leaderboard: { EN: "Leaderboard", RU: "Рейтинг", KG: "Рейтинг" },
  about: { EN: "About", RU: "О нас", KG: "Биз жөнүндө" },
  login: { EN: "Login", RU: "Войти", KG: "Кирүү" },
  logout: { EN: "Logout", RU: "Выйти", KG: "Чыгуу" },
  dashboard: { EN: "Dashboard", RU: "Панель", KG: "Башкаруу" },
  free_banner: {
    EN: "100% FREE FOR EVERYONE",
    RU: "100% БЕСПЛАТНО ДЛЯ ВСЕХ",
    KG: "БАРДЫГЫ ҮЧҮН 100% АКЫСЫЗ"
  },
  get_started: { EN: "Get Started", RU: "Начать", KG: "Баштоо" },
  explore_categories: { EN: "Explore Categories", RU: "Посмотреть категории", KG: "Категорияларды көрүү" },
  loading: { EN: "Loading...", RU: "Загрузка...", KG: "Жүктөлүүдө..." },
  non_profit: { EN: "Non-profit educational project.", RU: "Некоммерческий образовательный проект.", KG: "Коммерциялык эмес билим берүү долбоору." },
  all_rights: { EN: "© 2026 HighStep Academy. All rights reserved.", RU: "© 2026 HighStep Academy. Все права защищены.", KG: "© 2026 HighStep Academy. Бардык укуктар корголгон." },

  // --- Home Page ---
  feature_free_title: { EN: "Free Learning", RU: "Бесплатное обучение", KG: "Бекер билим алуу" },
  feature_free_desc: {
    EN: "Access high-quality peer tutoring and resources completely free of charge, forever.",
    RU: "Получайте доступ к качественному взаимному наставничеству и ресурсам абсолютно бесплатно, навсегда.",
    KG: "Жогорку сапаттагы билимге жана окуу ресурстарына баары үчүн бирдей жана акысыз мүмкүнчүлүк."
  },
  feature_mentors_title: { EN: "Expert Mentors", RU: "Опытные менторы", KG: "Тажрыйбалуу менторлор" },
  feature_mentors_desc: {
    EN: "Learn from experienced students who have excelled in their subjects and exams.",
    RU: "Учитесь у опытных студентов, отлично знающих свои предметы и успешно сдавших экзамены.",
    KG: "Өз тармагын мыкты билген эксперттерден жана алдыңкы студенттерден билим алыңыз."
  },
  feature_credits_title: { EN: "Earn Credits", RU: "Зарабатывайте кредиты", KG: "Коомчулук" },
  feature_credits_desc: {
    EN: "Mentors earn Tutor Credits and climb the leaderboard while helping others succeed.",
    RU: "Менторы зарабатывают кредиты и поднимаются в рейтинге, помогая другим добиться успеха.",
    KG: "Студенттер тарабынан студенттер үчүн түзүлгөн, бири-бирин колдогон билим берүү чөйрөсү."
  },
  community_title: { EN: "Built by Students, for Students", RU: "Создано студентами — для студентов", KG: "Студенттер тарабынан — студенттер үчүн" },
  community_subtitle: {
    EN: "Join hundreds of motivated learners across Kyrgyzstan building a brighter future together.",
    RU: "Присоединяйтесь к сотням мотивированных учеников по всему Кыргызстану, которые вместе строят лучшее будущее.",
    KG: "Кыргызстан боюнча жүздөгөн жигердүү окуучуларга кошулуп, биргелешип жаркын келечек куруңуз."
  },
  testimonial_1: {
    EN: "HighStep Academy helped me prepare for the ORT when I couldn't afford expensive tutors. My mentor was patient and explained concepts in a way that finally made sense.",
    RU: "HighStep Academy помогла мне подготовиться к ОРТ, когда я не мог позволить себе дорогих репетиторов. Мой ментор был терпелив и объяснял материал так, что всё наконец стало понятным.",
    KG: "Кымбат репетиторлорго акчам жок кезде HighStep Academy ОРТке даярданууга жардам берди. Менторум сабырдуу болуп, түшүнүктөрдү жеткиликтүү түрдө түшүндүрдү."
  },
  testimonial_1_role: { EN: "High School Senior, Bishkek", RU: "Выпускник школы, Бишкек", KG: "Мектептин бүтүрүүчүсү, Бишкек" },
  testimonial_2: {
    EN: "Volunteering as a mentor has been incredibly rewarding. Not only am I helping younger students, but explaining concepts also strengthens my own understanding.",
    RU: "Работа волонтёром-ментором оказалась невероятно ценной. Я не только помогаю младшим студентам, но и объяснение материала укрепляет моё собственное понимание.",
    KG: "Ментор катары ыктыярдуу болуу мага абдан пайдалуу болду. Мен жаш студенттерге жардам берип гана тим болбостон, түшүнүктөрдү түшүндүрүү өзүмдүн деле түшүнүүмдү бекемдейт."
  },
  testimonial_2_role: { EN: "STEM Mentor, Osh", RU: "Ментор по точным наукам, Ош", KG: "STEM ментору, Ош" },
  no_sessions_found: { EN: "No sessions found", RU: "Занятия не найдены", KG: "Сабактар табылган жок" },

  // --- Categories Page ---
  subject_categories: { EN: "Subject Categories", RU: "Учебные категории", KG: "Предметтик категориялар" },
  categories_subtitle: {
    EN: "Find the right study group or mentor for your academic goals. All sessions are 100% free.",
    RU: "Найдите подходящую группу или ментора для ваших учебных целей. Все занятия полностью бесплатны.",
    KG: "Окуу максаттарыңыз үчүн туура топту же ментору табыңыз. Бардык сабактар 100% акысыз."
  },
  view_sessions: { EN: "View Sessions", RU: "Смотреть сессии", KG: "Сессияларды көрүү" },
  cat_english_title: { EN: "English Speaking Club", RU: "Клуб разговорного английского", KG: "Англис тили клубу" },
  cat_english_desc: {
    EN: "Practice conversational English with peers. From beginner basics to advanced discussions.",
    RU: "Практикуйте разговорный английский с ровесниками. От базового уровня до продвинутых дискуссий.",
    KG: "Тентуштарыңыз менен сүйлөшүү аркылуу тил деңгээлиңизди өстүрүңүз."
  },
  cat_kyrgyz_title: { EN: "Kyrgyz Language Club", RU: "Клуб кыргызского языка", KG: "Кыргыз тили клубу" },
  cat_kyrgyz_desc: {
    EN: "Celebrate our heritage. Improve grammar, literature understanding, and conversational skills.",
    RU: "Прославляйте наше наследие. Улучшайте грамматику, понимание литературы и разговорные навыки.",
    KG: "Маданиятыбызды сыйлайбыз. Грамматиканы, адабиятты жана сүйлөшүү жөндөмдүүлүктөрүн өркүндөтүңүз."
  },
  cat_stem_title: { EN: "STEM", RU: "Точные науки", KG: "STEM" },
  cat_stem_desc: {
    EN: "Algebra, Geometry, Physics, and Chemistry. Get help with difficult concepts and homework.",
    RU: "Алгебра, геометрия, физика и химия. Получите помощь со сложными концепциями и домашними заданиями.",
    KG: "Математика, физика жана химия дүйнөсүнө биз менен бирге кадам таштаңыз."
  },
  cat_exam_title: { EN: "Exam Prep", RU: "Подготовка к экзаменам", KG: "Экзамендерге даярдык" },
  cat_exam_desc: {
    EN: "Targeted preparation for SAT, ORT, and MUN training with students who have succeeded before.",
    RU: "Целенаправленная подготовка к SAT, ОРТ и МУН с теми, кто уже добился успеха.",
    KG: "ОРТ, SAT жана башка эл аралык тесттерге натыйжалуу даярданыңыз."
  },

  // --- Leaderboard Page ---
  mentor_leaderboard: { EN: "Mentor Leaderboard", RU: "Рейтинг менторов", KG: "Менторлордун рейтинги" },
  leaderboard_subtitle: {
    EN: "Recognizing our most dedicated student mentors who volunteer their time to help others succeed.",
    RU: "Мы чтим наших самых преданных менторов, которые добровольно помогают другим добиться успеха.",
    KG: "Башкаларга жетишүүгө жардам берген эң берилген менторлорубузду баалайбыз."
  },
  rank: { EN: "Rank", RU: "Место", KG: "Орун" },
  mentor: { EN: "Mentor", RU: "Ментор", KG: "Ментор" },
  tutor_credits: { EN: "Tutor Credits", RU: "Кредиты ментора", KG: "Ментор кредиттери" },
  expert_mentor: { EN: "Expert Mentor", RU: "Опытный ментор", KG: "Тажрыйбалуу ментор" },
  credits_per_session: {
    EN: "Mentors earn 1 Tutor Credit for every completed 1-hour session.",
    RU: "Менторы получают 1 кредит за каждое завершённое занятие продолжительностью 1 час.",
    KG: "Менторлор ар бир аяктаган 1 саатты сабак үчүн 1 кредит алат."
  },
  no_mentors: { EN: "No mentors yet. Be the first to register as a mentor!", RU: "Пока нет менторов. Станьте первым!", KG: "Азырынча менторлор жок. Биринчи болуп катталыңыз!" },

  // --- About Page ---
  about_title: { EN: "About Us", RU: "О нас", KG: "Биз жөнүндө" },
  about_subtitle: {
    EN: "HighStep Academy was founded by a passionate group of students who believe that quality education should not be a privilege, but a right for every student in Kyrgyzstan.",
    RU: "HighStep Academy основана группой увлечённых студентов, убеждённых в том, что качественное образование — это не привилегия, а право каждого ученика в Кыргызстане.",
    KG: "HighStep Academy — Кыргызстандагы окуучулар үчүн билим алуу артыкчылык эмес, ар бир адамдын укугу деп ишенген жаштар тобу тарабынан негизделген."
  },
  vision_title: { EN: "Our Vision", RU: "Наше видение", KG: "Биздин максат" },
  vision_text: {
    EN: "We envision a Kyrgyzstan where every ambitious student, regardless of their financial situation or geographic location, has access to the guidance and knowledge they need to succeed academically and professionally. Through peer-to-peer mentorship, we're building a supportive ecosystem that empowers the next generation of leaders.",
    RU: "Мы видим Кыргызстан, где каждый целеустремлённый студент, независимо от финансовых возможностей или места жительства, имеет доступ к знаниям и наставничеству для академического и профессионального успеха. Через взаимное наставничество мы создаём поддерживающую экосистему, которая воспитывает следующее поколение лидеров.",
    KG: "Биз Кыргызстандын булуң-бурчундагы ар бир окуучунун потенциалын ачууну каалайбыз. Каржылык же географиялык тоскоолдуктарга карабастан, сапаттуу билим берүү аркылуу келечектеги лидерлердин өсүшүнө шарт түзөбүз."
  },
  cofounder_academic: { EN: "Co-Founder & Academic Director", RU: "Со-основатель и академический директор", KG: "Негиздөөчү жана академиялык директор" },
  cofounder_ops: { EN: "Co-Founder & Operations Lead", RU: "Со-основатель и руководитель операций", KG: "Негиздөөчү жана операциялык жетекчи" },
  cofounder_community: { EN: "Co-Founder & Community Manager", RU: "Со-основатель и менеджер сообщества", KG: "Негиздөөчү жана коомчулук менен байланыш менеджери" },
  cofounder_mentorship: { EN: "Co-Founder & Mentorship Coordinator", RU: "Со-основатель и координатор менторства", KG: "Негиздөөчү жана менторлорду координациялоочу" },
  cofounder_tech: { EN: "Co-Founder & Technical Lead", RU: "Со-основатель и технический руководитель", KG: "Негиздөөчү жана техникалык жетекчи" },

  // --- Sessions Page ---
  my_sessions: { EN: "My Mentorship Sessions", RU: "Мои занятия", KG: "Менин сабактарым" },
  upcoming_sessions: { EN: "Upcoming Sessions", RU: "Предстоящие занятия", KG: "Алдыдагы сабактар" },
  mentor_sessions_desc: {
    EN: "Schedule and manage your tutoring sessions.",
    RU: "Планируйте и управляйте своими занятиями.",
    KG: "Сабактарыңызды пландаңыз жана башкарыңыз."
  },
  student_sessions_desc: {
    EN: "Browse and join free peer-tutoring sessions.",
    RU: "Просматривайте и присоединяйтесь к бесплатным занятиям.",
    KG: "Бекер сабактарды карап, аларга кошулуңуз."
  },
  schedule_session: { EN: "Schedule Session", RU: "Запланировать занятие", KG: "Сабак пландоо" },
  schedule_new_session: { EN: "Schedule New Session", RU: "Новое занятие", KG: "Жаңы сабак" },
  search_placeholder: { EN: "Search subjects or mentors...", RU: "Поиск по теме или ментору...", KG: "Тема же ментор боюнча издөө..." },
  subject_topic: { EN: "Subject / Topic", RU: "Предмет / Тема", KG: "Предмет / Тема" },
  select_subject: { EN: "Select a subject", RU: "Выберите предмет", KG: "Предметти тандаңыз" },
  date_label: { EN: "Date", RU: "Дата", KG: "Дата" },
  time_label: { EN: "Time", RU: "Время", KG: "Убакыт" },
  zoom_link_label: { EN: "Zoom Meeting Link", RU: "Ссылка Zoom", KG: "Zoom шилтемеси" },
  zoom_link_placeholder: { EN: "https://zoom.us/j/...", RU: "https://zoom.us/j/...", KG: "https://zoom.us/j/..." },
  schedule_btn: { EN: "Schedule", RU: "Запланировать", KG: "Пландоо" },
  join_lesson: { EN: "Join Lesson", RU: "Присоединиться", KG: "Сабакка кирүү" },
  start_session: { EN: "Start Session", RU: "Начать занятие", KG: "Сабакты баштоо" },
  with_mentor: { EN: "with", RU: "с", KG: "менен" },
  no_sessions_mentor: {
    EN: "You haven't scheduled any sessions yet.",
    RU: "Вы ещё не запланировали ни одного занятия.",
    KG: "Сиз азырынча эч бир сабак пландаган жоксуз."
  },
  no_sessions_student: {
    EN: "No upcoming sessions match your search.",
    RU: "Нет предстоящих занятий по вашему запросу.",
    KG: "Сиздин издөөңүзгө туура келген сабактар жок."
  },
  missing_fields: { EN: "Missing fields", RU: "Заполните все поля", KG: "Бардык маалыматтарды толтуруңуз" },
  missing_fields_desc: {
    EN: "Please fill in all details for the session.",
    RU: "Пожалуйста, заполните все поля занятия.",
    KG: "Сабактын бардык маалыматтарын толтуруңуз."
  },
  session_scheduled: { EN: "Session Scheduled", RU: "Занятие запланировано", KG: "Сабак пландалды" },
  session_scheduled_desc: {
    EN: "Your session has been saved and is now visible to students.",
    RU: "Ваше занятие сохранено и теперь видно студентам.",
    KG: "Сиздин сабак сакталды жана студенттерге көрүнөт."
  },
  error_title: { EN: "Error", RU: "Ошибка", KG: "Ката" },
  error_save_session: {
    EN: "Failed to save session. Please try again.",
    RU: "Не удалось сохранить занятие. Попробуйте ещё раз.",
    KG: "Сабакты сактоо мүмкүн болгон жок. Кайталап көрүңүз."
  },

  // --- Dashboard Page ---
  mentor_dashboard: { EN: "Mentor Dashboard", RU: "Панель ментора", KG: "Ментор башкаруу панели" },
  dashboard_subtitle: {
    EN: "Manage your sessions and track your impact.",
    RU: "Управляйте своими занятиями и отслеживайте ваш вклад.",
    KG: "Сабактарыңызды башкарыңыз жана таасирыңызды байкаңыз."
  },
  your_credits: { EN: "Your Tutor Credits", RU: "Ваши кредиты", KG: "Сиздин кредиттериңиз" },
  sessions_posted: { EN: "Sessions Posted", RU: "Занятий создано", KG: "Жарыяланган сабактар" },
  post_new_session: { EN: "Post New Session", RU: "Создать занятие", KG: "Жаңы сабак жарыялоо" },
  your_sessions: { EN: "Your Sessions", RU: "Ваши занятия", KG: "Сиздин сабактарыңыз" },
  no_sessions_yet: {
    EN: "You haven't posted any sessions yet. Use the form above to get started!",
    RU: "Вы ещё не создали ни одного занятия. Воспользуйтесь формой выше!",
    KG: "Сиз азырынча эч бир сабак жарыялаган жоксуз. Жогорудагы форманы колдонуңуз!"
  },
  credit_earned: {
    EN: "1 Tutor Credit earned!",
    RU: "1 кредит ментора получен!",
    KG: "1 ментор кредити алынды!"
  },
  mentor_only: {
    EN: "This page is for mentors only. Please log in as a mentor.",
    RU: "Эта страница доступна только для менторов.",
    KG: "Бул бет менторлор үчүн гана. Ментор катары кириңиз."
  },
  go_login: { EN: "Go to Login", RU: "Перейти ко входу", KG: "Кирүүгө өтүү" },
  posting: { EN: "Posting...", RU: "Сохранение...", KG: "Сакталууда..." },
  subject_english: { EN: "English Speaking Club", RU: "Клуб английского языка", KG: "Англис тили клубу" },
  subject_kyrgyz: { EN: "Kyrgyz Language Club", RU: "Клуб кыргызского языка", KG: "Кыргыз тили клубу" },
  subject_math: { EN: "Math / Algebra", RU: "Математика / Алгебра", KG: "Математика / Алгебра" },
  subject_physics: { EN: "Physics", RU: "Физика", KG: "Физика" },
  subject_chemistry: { EN: "Chemistry", RU: "Химия", KG: "Химия" },
  subject_sat: { EN: "SAT Prep", RU: "Подготовка к SAT", KG: "SAT даярдыгы" },
  subject_ort: { EN: "ORT Prep", RU: "Подготовка к ОРТ", KG: "ОРТ даярдыгы" },
  subject_mun: { EN: "MUN Training", RU: "Тренинг МУН", KG: "МУН тренинги" },
  subject_other: { EN: "Other", RU: "Другое", KG: "Башка" },

  // --- Student Dashboard ---
  student_dashboard: { EN: "Student Dashboard", RU: "Панель студента", KG: "Студент башкаруу панели" },
  welcome_student: { EN: "Welcome", RU: "Добро пожаловать", KG: "Кош келиңиз" },
  browse_sessions: { EN: "Browse Sessions", RU: "Смотреть занятия", KG: "Сабактарды карап чыгуу" },
  filter_all: { EN: "All Subjects", RU: "Все предметы", KG: "Бардык предметтер" },
  rejoin_lesson: { EN: "Rejoin", RU: "Снова войти", KG: "Кайра кирүү" },
  no_zoom_link: { EN: "Link Not Available", RU: "Ссылка недоступна", KG: "Шилтеме жок" },
  joined_badge: { EN: "Joined", RU: "Вошли", KG: "Кирдиңиз" },
  my_joined_sessions: { EN: "My Joined Sessions", RU: "Мои занятия", KG: "Менин кирген сабактарым" },
  no_joined_sessions: {
    EN: "You haven't joined any sessions yet. Browse above and click Join to get started!",
    RU: "Вы ещё не присоединились ни к одному занятию. Выберите занятие выше и нажмите «Присоединиться»!",
    KG: "Сиз азырынча эч бир сабакка кирген жоксуз. Жогорудан сабак тандап, «Кирүү» баскычын басыңыз!"
  },
  joined_session_toast: { EN: "Joined session!", RU: "Вы присоединились к занятию!", KG: "Сабакка кирдиңиз!" },
  student_only: {
    EN: "This page is for students only. Please log in as a student.",
    RU: "Эта страница доступна только для студентов.",
    KG: "Бул бет студенттер үчүн гана. Студент катары кириңиз."
  },

  // --- Login Page ---
  welcome_back: { EN: "Welcome Back", RU: "С возвращением", KG: "Кайра келиңиз" },
  join_academy: { EN: "Join HighStep Academy", RU: "Присоединиться к HighStep Academy", KG: "HighStep Academyга кошулуңуз" },
  login_subtitle: { EN: "Enter your credentials to access your account", RU: "Введите данные для входа в аккаунт", KG: "Аккаунтуңузга кирүү үчүн маалыматтарды киргизиңиз" },
  signup_subtitle: { EN: "Create an account to start your journey", RU: "Создайте аккаунт, чтобы начать путь", KG: "Сапарыңызды баштоо үчүн аккаунт түзүңүз" },
  full_name: { EN: "Full Name", RU: "Полное имя", KG: "Толук аты" },
  email: { EN: "Email", RU: "Электронная почта", KG: "Электрондук почта" },
  password: { EN: "Password", RU: "Пароль", KG: "Сырсөз" },
  i_am: { EN: "I am a...", RU: "Я являюсь...", KG: "Мен болом..." },
  student_label: { EN: "Student", RU: "Студент", KG: "Студент" },
  mentor_label: { EN: "Mentor", RU: "Ментор", KG: "Ментор" },
  sign_in_btn: { EN: "Sign In", RU: "Войти", KG: "Кирүү" },
  create_account_btn: { EN: "Create Account", RU: "Создать аккаунт", KG: "Аккаунт түзүү" },
  no_account: { EN: "Don't have an account?", RU: "Нет аккаунта?", KG: "Аккаунтуңуз жокпу?" },
  have_account: { EN: "Already have an account?", RU: "Уже есть аккаунт?", KG: "Аккаунтуңуз барбы?" },
  sign_up_link: { EN: "Sign Up", RU: "Зарегистрироваться", KG: "Катталуу" },
  sign_in_link: { EN: "Sign In", RU: "Войти", KG: "Кирүү" },
  welcome_back_toast: { EN: "Welcome back!", RU: "С возвращением!", KG: "Кайра келиңиз!" },
  account_created_toast: { EN: "Account created!", RU: "Аккаунт создан!", KG: "Аккаунт түзүлдү!" },
  logged_in_toast: { EN: "You have successfully logged in.", RU: "Вы успешно вошли в систему.", KG: "Сиз ийгиликтүү кирдиңиз." },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('EN');

  useEffect(() => {
    const savedLang = localStorage.getItem('highstep_lang') as Language;
    if (savedLang && ['EN', 'RU', 'KG'].includes(savedLang)) {
      setLanguage(savedLang);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('highstep_lang', lang);
  };

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
