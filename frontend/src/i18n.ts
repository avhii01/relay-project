/**
 * Internationalization (i18n) & Language Preference System.
 * Supports on-the-fly language switching with persistence in localStorage.
 */

export type LanguageCode = 'en' | 'es' | 'fr' | 'de' | 'hi' | 'ja' | 'zh' | 'pt';

export interface LanguageInfo {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: LanguageInfo[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷' },
];

export const LANGUAGE_STORAGE_KEY = 'relay.user.language';

export function getStoredLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY) as LanguageCode | null;
    if (saved && SUPPORTED_LANGUAGES.some((l) => l.code === saved)) {
      return saved;
    }
    const browserLang = (navigator.language || '').slice(0, 2).toLowerCase();
    const match = SUPPORTED_LANGUAGES.find((l) => l.code === browserLang);
    return match ? match.code : 'en';
  } catch {
    return 'en';
  }
}

export function persistLanguage(lang: LanguageCode): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Storage quota or private mode fallback
  }
}

export type TranslationKey =
  | 'appName'
  | 'ordersAndRecovery'
  | 'totalTickets'
  | 'supportTickets'
  | 'searchPlaceholder'
  | 'openCustomerPortal'
  | 'settings'
  | 'signOut'
  | 'language'
  | 'languagePreference'
  | 'languagePreferenceDesc'
  | 'totalTicketsTitle'
  | 'totalTicketsDesc'
  | 'kpiTotal'
  | 'kpiNew'
  | 'kpiInProgress'
  | 'kpiResolved'
  | 'kpiActive'
  | 'kpiPending'
  | 'kpiDone'
  | 'filterAll'
  | 'filterNew'
  | 'filterWorking'
  | 'filterHold'
  | 'filterWaiting'
  | 'filterResolved'
  | 'filterEscalated'
  | 'changeEmail'
  | 'changeEmailDesc'
  | 'changeEmailBtn'
  | 'changeName'
  | 'changeNameDesc'
  | 'changeId'
  | 'changeIdDesc'
  | 'changePassword'
  | 'customerSupport'
  | 'newChat'
  | 'typeMessage'
  | 'send'
  | 'pressEnter'
  | 'save';

export const TRANSLATIONS: Record<LanguageCode, Record<TranslationKey, string>> = {
  en: {
    appName: 'Relay',
    ordersAndRecovery: 'Orders & recovery',
    totalTickets: 'Total tickets',
    supportTickets: 'Support tickets',
    searchPlaceholder: 'Search resources, orders, and tickets...',
    openCustomerPortal: 'Open Customer Portal →',
    settings: 'Settings',
    signOut: 'Sign out',
    language: 'Language',
    languagePreference: 'Language & Locale Preference',
    languagePreferenceDesc: 'Choose your preferred interface language across the console and support portal.',
    totalTicketsTitle: 'Total Tickets',
    totalTicketsDesc: 'Google Cloud Console Operations · Total Ticket Status & Queue Management',
    kpiTotal: 'TOTAL TICKETS',
    kpiNew: 'NEW TICKETS',
    kpiInProgress: 'IN PROGRESS',
    kpiResolved: 'RESOLVED',
    kpiActive: 'active',
    kpiPending: 'pending',
    kpiDone: 'done',
    filterAll: 'All Tickets',
    filterNew: 'New Tickets',
    filterWorking: 'Working',
    filterHold: 'On Hold',
    filterWaiting: 'Waiting for Caller',
    filterResolved: 'Resolved',
    filterEscalated: 'Escalated',
    changeEmail: 'Change Work / Admin Email Address',
    changeEmailDesc: 'Update your official operator email address for communications, ticket alerts, and notifications.',
    changeEmailBtn: 'Save Email',
    changeName: 'Change Display Name / Username',
    changeNameDesc: 'Update how your name appears on assigned tickets, audit trails, and supervisor resolution notes.',
    changeId: 'Change Specialist / Admin ID',
    changeIdDesc: 'Your staff login identifier stored directly in the database (e.g. ADM-9041 or SPT-1002).',
    changePassword: 'Change Operator Password',
    customerSupport: 'Customer support',
    newChat: 'New chat',
    typeMessage: 'Type a message... (e.g. "Hi")',
    send: 'Send',
    pressEnter: 'Press Enter to send · Shift+Enter adds a line',
    save: 'Save',
  },
  es: {
    appName: 'Relay',
    ordersAndRecovery: 'Pedidos y recuperación',
    totalTickets: 'Total de tickets',
    supportTickets: 'Tickets de soporte',
    searchPlaceholder: 'Buscar recursos, pedidos y tickets...',
    openCustomerPortal: 'Abrir portal del cliente →',
    settings: 'Configuración',
    signOut: 'Cerrar sesión',
    language: 'Idioma',
    languagePreference: 'Preferencia de idioma y región',
    languagePreferenceDesc: 'Elija su idioma preferido para la consola y el portal de soporte.',
    totalTicketsTitle: 'Total de Tickets',
    totalTicketsDesc: 'Operaciones de consola · Estado total de tickets y gestión de colas',
    kpiTotal: 'TOTAL TICKETS',
    kpiNew: 'NUEVOS TICKETS',
    kpiInProgress: 'EN PROGRESO',
    kpiResolved: 'RESUELTOS',
    kpiActive: 'activos',
    kpiPending: 'pendientes',
    kpiDone: 'listos',
    filterAll: 'Todos los tickets',
    filterNew: 'Nuevos tickets',
    filterWorking: 'Trabajando',
    filterHold: 'En espera',
    filterWaiting: 'Esperando respuesta',
    filterResolved: 'Resueltos',
    filterEscalated: 'Escalados',
    changeEmail: 'Cambiar correo de administrador / trabajo',
    changeEmailDesc: 'Actualice su correo oficial para notificaciones y alertas de tickets.',
    changeEmailBtn: 'Guardar correo',
    changeName: 'Cambiar nombre para mostrar',
    changeNameDesc: 'Actualice cómo aparece su nombre en los tickets y registros de auditoría.',
    changeId: 'Cambiar ID de especialista / admin',
    changeIdDesc: 'Su identificador de inicio de sesión guardado en la base de datos.',
    changePassword: 'Cambiar contraseña de operador',
    customerSupport: 'Atención al cliente',
    newChat: 'Nuevo chat',
    typeMessage: 'Escriba un mensaje...',
    send: 'Enviar',
    pressEnter: 'Presione Enter para enviar · Shift+Enter agrega una línea',
    save: 'Guardar',
  },
  fr: {
    appName: 'Relay',
    ordersAndRecovery: 'Commandes et récupération',
    totalTickets: 'Total des tickets',
    supportTickets: 'Tickets de support',
    searchPlaceholder: 'Rechercher des ressources, commandes, tickets...',
    openCustomerPortal: 'Ouvrir portail client →',
    settings: 'Paramètres',
    signOut: 'Déconnexion',
    language: 'Langue',
    languagePreference: 'Préférence de langue et région',
    languagePreferenceDesc: 'Choisissez votre langue préférée pour la console et le support.',
    totalTicketsTitle: 'Total des Tickets',
    totalTicketsDesc: 'Opérations de console · Statut total des tickets et gestion des files',
    kpiTotal: 'TOTAL TICKETS',
    kpiNew: 'NOUVEAUX TICKETS',
    kpiInProgress: 'EN COURS',
    kpiResolved: 'RÉSOLUS',
    kpiActive: 'actifs',
    kpiPending: 'en attente',
    kpiDone: 'terminé',
    filterAll: 'Tous les tickets',
    filterNew: 'Nouveaux tickets',
    filterWorking: 'En cours',
    filterHold: 'En attente',
    filterWaiting: 'En attente du client',
    filterResolved: 'Résolus',
    filterEscalated: 'Transmis',
    changeEmail: 'Changer l\'adresse e-mail admin / travail',
    changeEmailDesc: 'Mettez à jour votre e-mail opérateur pour les alertes et notifications.',
    changeEmailBtn: 'Enregistrer e-mail',
    changeName: 'Changer le nom d\'affichage',
    changeNameDesc: 'Mettez à jour le nom affiché sur les tickets et l\'audit.',
    changeId: 'Changer l\'ID spécialiste / admin',
    changeIdDesc: 'Votre identifiant de connexion enregistré dans la base de données.',
    changePassword: 'Changer le mot de passe',
    customerSupport: 'Support client',
    newChat: 'Nouvelle conversation',
    typeMessage: 'Écrivez un message...',
    send: 'Envoyer',
    pressEnter: 'Appuyez sur Entrée pour envoyer',
    save: 'Enregistrer',
  },
  de: {
    appName: 'Relay',
    ordersAndRecovery: 'Bestellungen & Wiederherstellung',
    totalTickets: 'Gesamte Tickets',
    supportTickets: 'Support-Tickets',
    searchPlaceholder: 'Ressourcen, Bestellungen und Tickets suchen...',
    openCustomerPortal: 'Kundenportal öffnen →',
    settings: 'Einstellungen',
    signOut: 'Abmelden',
    language: 'Sprache',
    languagePreference: 'Sprach- und Regionseinstellungen',
    languagePreferenceDesc: 'Wählen Sie Ihre bevorzugte Sprache für Konsole und Support.',
    totalTicketsTitle: 'Gesamte Tickets',
    totalTicketsDesc: 'Konsolen-Betrieb · Gesamt-Ticketstatus und Warteschlangenverwaltung',
    kpiTotal: 'GESAMT TICKETS',
    kpiNew: 'NEUE TICKETS',
    kpiInProgress: 'IN BEARBEITUNG',
    kpiResolved: 'GELÖST',
    kpiActive: 'aktiv',
    kpiPending: 'ausstehend',
    kpiDone: 'erledigt',
    filterAll: 'Alle Tickets',
    filterNew: 'Neue Tickets',
    filterWorking: 'In Bearbeitung',
    filterHold: 'Pausiert',
    filterWaiting: 'Warte auf Kunde',
    filterResolved: 'Gelöst',
    filterEscalated: 'Eskaliert',
    changeEmail: 'Admin / Dienst-E-Mail ändern',
    changeEmailDesc: 'Aktualisieren Sie Ihre offizielle E-Mail-Adresse für Benachrichtigungen.',
    changeEmailBtn: 'E-Mail speichern',
    changeName: 'Anzeigenamen ändern',
    changeNameDesc: 'Aktualisieren Sie Ihren Namen für Tickets und Prüfprotokolle.',
    changeId: 'Spezialisten / Admin-ID ändern',
    changeIdDesc: 'Ihre Mitarbeiterkennung in der Datenbank.',
    changePassword: 'Passwort ändern',
    customerSupport: 'Kundensupport',
    newChat: 'Neuer Chat',
    typeMessage: 'Nachricht eingeben...',
    send: 'Senden',
    pressEnter: 'Eingabetaste zum Senden',
    save: 'Speichern',
  },
  hi: {
    appName: 'रिले (Relay)',
    ordersAndRecovery: 'ऑर्डर और रिकवरी',
    totalTickets: 'कुल टिकट (Total Tickets)',
    supportTickets: 'सपोर्ट टिकट',
    searchPlaceholder: 'संसाधन, ऑर्डर और टिकट खोजें...',
    openCustomerPortal: 'ग्राहक पोर्टल खोलें →',
    settings: 'सेटिंग्स',
    signOut: 'साइन आउट',
    language: 'भाषा (Language)',
    languagePreference: 'भाषा प्राथमिकता (Language Preference)',
    languagePreferenceDesc: 'कंसोल और सहायता पोर्टल के लिए अपनी पसंदीदा भाषा चुनें।',
    totalTicketsTitle: 'कुल टिकट (Total Tickets)',
    totalTicketsDesc: 'गूगल क्लाउड कंसोल संचालन · कुल टिकट स्थिति और प्रबंधन',
    kpiTotal: 'कुल टिकट',
    kpiNew: 'नए टिकट',
    kpiInProgress: 'प्रगति में',
    kpiResolved: 'समाधान हो गया',
    kpiActive: 'सक्रिय',
    kpiPending: 'लंबित',
    kpiDone: 'पूर्ण',
    filterAll: 'सभी टिकट',
    filterNew: 'नए टिकट',
    filterWorking: 'कार्य प्रगति पर',
    filterHold: 'रोका गया',
    filterWaiting: 'ग्राहक की प्रतीक्षा',
    filterResolved: 'समाधान हो गया',
    filterEscalated: 'उच्च स्तर पर भेजा',
    changeEmail: 'कार्य / व्यवस्थापक ईमेल बदलें',
    changeEmailDesc: 'सूचनाओं और टिकट चेतावनियों के लिए अपना आधिकारिक ईमेल पता अपडेट करें।',
    changeEmailBtn: 'ईमेल सहेजें',
    changeName: 'प्रदर्शित नाम / उपयोगकर्ता नाम बदलें',
    changeNameDesc: 'टिकटों और ऑडिट रिकॉर्ड्स में आपका नाम कैसे दिखाई देता है, इसे अपडेट करें।',
    changeId: 'विशेषज्ञ / व्यवस्थापक आईडी बदलें',
    changeIdDesc: 'डेटाबेस में सहेजी गई आपकी आधिकारिक पहचान संख्या।',
    changePassword: 'ऑपरेटर पासवर्ड बदलें',
    customerSupport: 'ग्राहक सहायता',
    newChat: 'नई बातचीत',
    typeMessage: 'संदेश लिखें... (उदा. "नमस्ते")',
    send: 'भेजें',
    pressEnter: 'भेजने के लिए Enter दबाएं',
    save: 'सहेजें',
  },
  ja: {
    appName: 'Relay',
    ordersAndRecovery: '注文と復旧',
    totalTickets: '総チケット (Total Tickets)',
    supportTickets: 'サポートチケット',
    searchPlaceholder: 'リソース、注文、チケットを検索...',
    openCustomerPortal: 'カスタマーポータルを開く →',
    settings: '設定',
    signOut: 'サインアウト',
    language: '言語',
    languagePreference: '言語と地域の設定',
    languagePreferenceDesc: 'コンソールとサポートポータルの表示言語を選択します。',
    totalTicketsTitle: '総チケット (Total Tickets)',
    totalTicketsDesc: 'コンソール運用 · チケット総ステータスとキュー管理',
    kpiTotal: '総チケット',
    kpiNew: '新規チケット',
    kpiInProgress: '対応中',
    kpiResolved: '解決済み',
    kpiActive: 'アクティブ',
    kpiPending: '保留中',
    kpiDone: '完了',
    filterAll: 'すべてのチケット',
    filterNew: '新規チケット',
    filterWorking: '対応中',
    filterHold: '一時停止',
    filterWaiting: '顧客待ち',
    filterResolved: '解決済み',
    filterEscalated: 'エスカレーション',
    changeEmail: '管理者 / 業務メールの変更',
    changeEmailDesc: '通知およびチケット連絡用の公式メールアドレスを更新します。',
    changeEmailBtn: 'メールを保存',
    changeName: '表示名を変更',
    changeNameDesc: '割り当てられたチケットや監査ログに表示される名前を更新します。',
    changeId: 'スタッフ / 管理者IDを変更',
    changeIdDesc: 'データベースに登録されているスタッフ識別ID。',
    changePassword: 'パスワードを変更',
    customerSupport: 'カスタマーサポート',
    newChat: '新規チャット',
    typeMessage: 'メッセージを入力...',
    send: '送信',
    pressEnter: 'Enterキーで送信',
    save: '保存',
  },
  zh: {
    appName: 'Relay',
    ordersAndRecovery: '订单与恢复',
    totalTickets: '工单总计 (Total Tickets)',
    supportTickets: '技术支持工单',
    searchPlaceholder: '搜索资源、订单和工单...',
    openCustomerPortal: '打开客户支持门户 →',
    settings: '设置',
    signOut: '退出登录',
    language: '语言',
    languagePreference: '语言与偏好设置',
    languagePreferenceDesc: '选择您在控制台与支持门户中偏好的界面语言。',
    totalTicketsTitle: '工单总览 (Total Tickets)',
    totalTicketsDesc: '控制台运营 · 工单综合状态与队列管理',
    kpiTotal: '工单总数',
    kpiNew: '新工单',
    kpiInProgress: '处理中',
    kpiResolved: '已解决',
    kpiActive: '活跃',
    kpiPending: '待处理',
    kpiDone: '完成',
    filterAll: '所有工单',
    filterNew: '新工单',
    filterWorking: '处理中',
    filterHold: '挂起',
    filterWaiting: '等待客户',
    filterResolved: '已解决',
    filterEscalated: '已升级',
    changeEmail: '更改管理员 / 工作邮箱',
    changeEmailDesc: '更新用于接收工单通知与警报的官方电子邮件地址。',
    changeEmailBtn: '保存邮箱',
    changeName: '更改显示名称 / 用户名',
    changeNameDesc: '更新在分配工单和审计日志中显示的姓名。',
    changeId: '更改专员 / 管理员ID',
    changeIdDesc: '存储在数据库中的员工身份识别编码。',
    changePassword: '更改操作员密码',
    customerSupport: '客户支持',
    newChat: '新建会话',
    typeMessage: '输入消息...',
    send: '发送',
    pressEnter: '按回车发送',
    save: '保存',
  },
  pt: {
    appName: 'Relay',
    ordersAndRecovery: 'Pedidos e recuperação',
    totalTickets: 'Total de chamados',
    supportTickets: 'Chamados de suporte',
    searchPlaceholder: 'Buscar recursos, pedidos e chamados...',
    openCustomerPortal: 'Abrir portal do cliente →',
    settings: 'Configurações',
    signOut: 'Sair',
    language: 'Idioma',
    languagePreference: 'Preferência de idioma',
    languagePreferenceDesc: 'Escolha seu idioma de preferência no console e suporte.',
    totalTicketsTitle: 'Total de Chamados',
    totalTicketsDesc: 'Operações de console · Status total de chamados e filas',
    kpiTotal: 'TOTAL CHAMADOS',
    kpiNew: 'NOVOS CHAMADOS',
    kpiInProgress: 'EM ANDAMENTO',
    kpiResolved: 'RESOLVIDOS',
    kpiActive: 'ativos',
    kpiPending: 'pendentes',
    kpiDone: 'concluídos',
    filterAll: 'Todos os chamados',
    filterNew: 'Novos chamados',
    filterWorking: 'Em andamento',
    filterHold: 'Em espera',
    filterWaiting: 'Aguardando cliente',
    filterResolved: 'Resolvidos',
    filterEscalated: 'Escalados',
    changeEmail: 'Alterar e-mail de admin / trabalho',
    changeEmailDesc: 'Atualize seu e-mail para notificações e alertas de chamados.',
    changeEmailBtn: 'Salvar e-mail',
    changeName: 'Alterar nome de exibição',
    changeNameDesc: 'Atualize como seu nome aparece nos chamados e registros.',
    changeId: 'Alterar ID de especialista / admin',
    changeIdDesc: 'Seu identificador de login salvo no banco de dados.',
    changePassword: 'Alterar senha de operador',
    customerSupport: 'Suporte ao cliente',
    newChat: 'Nova conversa',
    typeMessage: 'Digite uma mensagem...',
    send: 'Enviar',
    pressEnter: 'Pressione Enter para enviar',
    save: 'Salvar',
  },
};

export function translate(key: TranslationKey, lang: LanguageCode = 'en', params?: Record<string, string | number>): string {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  let text = dict[key] || TRANSLATIONS.en[key] || key;
  if (params) {
    Object.entries(params).forEach(([paramKey, val]) => {
      text = text.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(val));
    });
  }
  return text;
}

import { useEffect, useState } from 'react';

export function useLanguage() {
  const [lang, setLangState] = useState<LanguageCode>(() => getStoredLanguage());

  useEffect(() => {
    const handleLangChange = (e: Event) => {
      const customEvent = e as CustomEvent<LanguageCode>;
      if (customEvent.detail) {
        setLangState(customEvent.detail);
      } else {
        setLangState(getStoredLanguage());
      }
    };
    window.addEventListener('relay-language-changed', handleLangChange);
    return () => window.removeEventListener('relay-language-changed', handleLangChange);
  }, []);

  const setLanguage = (newLang: LanguageCode) => {
    persistLanguage(newLang);
    setLangState(newLang);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('relay-language-changed', { detail: newLang }));
    }
  };

  const t = (key: TranslationKey, params?: Record<string, string | number>) => translate(key, lang, params);

  return { language: lang, setLanguage, t, languages: SUPPORTED_LANGUAGES };
}
