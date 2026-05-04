export type LegalSection = { heading: string; paragraphs: string[] };

export type PrivacyContent = {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
};

export const privacyPolicy: Record<"en" | "zh", PrivacyContent> = {
  en: {
    title: "Privacy Policy",
    lastUpdated: "Last updated: May 4, 2026",
    intro:
      "Jiujiang Hualing Co., Ltd. (“Hualing,” “we,” “us,” or “our”) respects your privacy. This Privacy Policy describes how we collect, use, store, and share personal information when you use our website (including hualing-diesel.com and related domains), contact us, or request quotations. It is designed for our B2B activities: manufacturing and export of diesel fuel injection components.",
    sections: [
      {
        heading: "1. Data controller",
        paragraphs: [
          "The controller of personal information described in this policy is Jiujiang Hualing Co., Ltd., Jiujiang City, Jiangxi Province, China.",
          "Contact: sales@hualing-diesel.com · Phone: +86 138-7927-9718.",
        ],
      },
      {
        heading: "2. Information we collect",
        paragraphs: [
          "Contact and account-related data: name, company name, job title (if provided), email address, phone or WhatsApp number, shipping or billing addresses when you give them to us, and the content of messages you send via contact forms, email, or quotation requests.",
          "Quote list / technical data: product identifiers you add to a quote list (e.g., OEM numbers, quantities) may be stored locally in your browser (see “Cookies and local storage”) or transmitted when you submit a quote inquiry.",
          "Technical data: IP address, browser type, device type, approximate region (derived from IP), pages viewed, and similar data through server logs or analytics tools, for security and to improve the site.",
          "We do not knowingly collect sensitive categories of data (such as health or biometric data) through this website.",
        ],
      },
      {
        heading: "3. How we use information",
        paragraphs: [
          "To respond to inquiries, prepare quotations, communicate about orders, shipments, and after-sales support.",
          "To operate and secure the website, prevent fraud and abuse, and comply with legal obligations.",
          "To analyze aggregated or de-identified usage to improve content and user experience.",
          "We do not sell your personal information. We do not use your data for automated decision-making that produces legal or similarly significant effects solely by automated means.",
        ],
      },
      {
        heading: "4. Legal bases (if you are in the EEA, UK, or similar jurisdictions)",
        paragraphs: [
          "Where applicable law requires a “legal basis,” we rely on: (a) performance of a contract or steps prior to entering a contract (responding to quotes, fulfilling orders); (b) our legitimate interests in operating a B2B website, securing IT systems, and developing our business, balanced against your rights; and (c) consent where we explicitly ask for it (e.g., certain cookies).",
        ],
      },
      {
        heading: "5. Cookies and local storage",
        paragraphs: [
          "Our site may use essential cookies or similar technologies needed for security, load balancing, or language preferences.",
          "If we use analytics or marketing cookies, we will describe them in a cookie notice or consent banner where required by law.",
          "Your browser may store quote-list items or language preference locally (e.g., localStorage) so the site remembers your choices; you can clear this data in your browser settings.",
        ],
      },
      {
        heading: "6. Sharing and processors",
        paragraphs: [
          "We may share data with service providers who host our website, send email, or provide IT support, solely under instructions and confidentiality obligations appropriate to their role.",
          "We may disclose information if required by law, court order, or competent authority, or to protect the rights, safety, and property of Hualing, our customers, or the public.",
        ],
      },
      {
        heading: "7. International transfers",
        paragraphs: [
          "We are based in China. If you access the site from other countries, your information may be processed in China and, if we use foreign hosting or tools, in those countries. Where required, we will use appropriate safeguards (such as standard contractual clauses) compatible with applicable law.",
        ],
      },
      {
        heading: "8. Retention",
        paragraphs: [
          "We keep contact and correspondence for as long as needed to handle your inquiry, perform contracts, and meet legal, tax, and accounting obligations. Technical logs may be kept for shorter periods unless security investigations require longer retention.",
        ],
      },
      {
        heading: "9. Security",
        paragraphs: [
          "We implement reasonable technical and organizational measures to protect personal information against unauthorized access, loss, or misuse. No method of transmission over the Internet is completely secure; please use secure channels when sending confidential commercial information.",
        ],
      },
      {
        heading: "10. Your rights",
        paragraphs: [
          "Depending on where you live, you may have rights to access, correct, delete, restrict processing, object, or port your data, and to withdraw consent where applicable. To exercise rights, contact sales@hualing-diesel.com. We may need to verify your identity before responding.",
          "If you are in the European Economic Area or UK, you may also lodge a complaint with your local data protection authority.",
          "If you are in China, you may exercise rights under the Personal Information Protection Law (PIPL) as applicable, including contacting us as above.",
        ],
      },
      {
        heading: "11. Children",
        paragraphs: [
          "Our website is directed at business users. We do not knowingly collect personal information from children under 16 (or the age defined locally). If you believe we have received such information, please contact us and we will delete it promptly.",
        ],
      },
      {
        heading: "12. Third-party sites",
        paragraphs: [
          "Our website may link to third-party sites or embed content. We are not responsible for their privacy practices; please read their policies before providing personal data.",
        ],
      },
      {
        heading: "13. Changes",
        paragraphs: [
          "We may update this Privacy Policy from time to time. The “Last updated” date will change, and we will post the revised policy on this page. Material changes may be highlighted on the website or communicated where appropriate.",
        ],
      },
    ],
  },
  zh: {
    title: "隐私政策",
    lastUpdated: "最近更新：2026年5月4日",
    intro:
      "九江华铃有限公司（下称“华铃”“我们”）重视您的隐私保护。本《隐私政策》说明在您使用我们的网站（包括 hualing-diesel.com 及我们可能使用的相关域名）、联系我们或提交询价时，我们如何收集、使用、存储与分享个人信息。本政策适用于我们以制造商及出口商身份开展的柴油燃油喷射系统及相关零部件 B2B 业务。",
    sections: [
      {
        heading: "一、个人信息处理者",
        paragraphs: [
          "本政策所述个人信息的处理者为九江华铃有限公司，注册及主要经营地：中国江西省九江市。",
          "联系方式：sales@hualing-diesel.com，电话：+86 138-7927-9718。",
        ],
      },
      {
        heading: "二、我们收集的信息",
        paragraphs: [
          "联系及业务信息：姓名、公司名称（如提供）、职务（如提供）、电子邮箱、电话或 WhatsApp、您在沟通中提供的收发货地址等，以及您通过联系表单、邮件或询价渠道发送的消息内容。",
          "与询盘相关的信息：您加入询盘清单的产品标识（如 OEM 号、数量）可能保存在您浏览器的本地存储中，或在您提交询盘时传送给我们（详见“Cookie 与本地存储”）。",
          "技术信息：为安全与改进网站之目的，我们可能通过服务器日志或分析工具处理 IP 地址、浏览器类型、设备类型、大致地域、访问页面等信息。",
          "我们不会通过本网站故意收集法律法规定义的敏感个人信息（如生物识别、医疗健康等）。",
        ],
      },
      {
        heading: "三、我们如何使用信息",
        paragraphs: [
          "用于回复咨询、准备报价、就与订单、发货及售后相关事项与您沟通。",
          "用于保障网站运行与安全、防范欺诈与滥用，以及履行法律法规要求。",
          "在去标识化或汇总的基础上分析使用情况，以改进内容与体验。",
          "我们不会出售您的个人信息，亦不会仅依自动化决策作出对您权益有重大影响的决定。",
        ],
      },
      {
        heading: "四、个人信息处理的法律依据（如适用）",
        paragraphs: [
          "在适用法律要求说明法律依据时，我们可能依据：（a）订立或履行合同所必需（如响应询价、履行订单）；（b）在尊重您权利的前提下，基于正当商业利益运营 B2B 网站、保障信息系统安全及开展业务；（c）在依法需要时征得您的同意（如部分 Cookie）。",
        ],
      },
      {
        heading: "五、Cookie 与本地存储",
        paragraphs: [
          "我们可能使用为实现基本功能、安全或负载均衡所必需的 Cookie 或类似技术；如涉及语言偏好，亦可能使用相应技术记录您的选择。",
          "若使用统计分析或营销类 Cookie，我们在法律要求时将通过弹窗或说明页提示并取得同意。",
          "询盘清单、语言偏好等数据可能保存在您设备本地的存储中，您可随时在浏览器中清除。",
        ],
      },
      {
        heading: "六、委托处理与提供",
        paragraphs: [
          "我们可能委托网站托管、邮件收发、IT 运维等服务商在必要范围内处理信息，并要求其采取保密及相应安全义务。",
          "在法律法规、司法机关或行政机关依法要求时，或为保护华铃、客户及公众的合法权益所必要时，我们可能依法披露信息。",
        ],
      },
      {
        heading: "七、跨境传输",
        paragraphs: [
          "我们主要在中国境内处理信息。若您从其他国家或地区访问本网站，或我们使用境外主机与工具，您的信息可能被传至境外。在适用《个人信息保护法》等法律要求时，我们将依法采取必要措施（如通过国家网信部门安全评估、经认证、签署标准合同等途径）。",
        ],
      },
      {
        heading: "八、保存期限",
        paragraphs: [
          "我们将在实现本政策所述目的所需的最短期限内保存信息，并在法律法规对留存期限有规定或合同另有约定的情形下依法延长。超过保存期限后，我们将删除或匿名化处理，除非法律另有要求。",
        ],
      },
      {
        heading: "九、安全",
        paragraphs: [
          "我们采取合理的技术与管理措施保护个人信息，防止未经授权的访问、泄露、损毁或滥用。请注意互联网传输并非绝对安全，涉及高度机密商业资料时请采用双方商定的方式传递。",
        ],
      },
      {
        heading: "十、您的权利",
        paragraphs: [
          "在适用法律允许的范围内，您可能享有查阅、复制、更正、删除、限制处理、撤回同意、获取副本等权利。如需行使权利，请通过 sales@hualing-diesel.com 联系我们；我们可能在法律允许范围内要求您核实身份。",
          "若您位于欧洲经济区或英国，您亦可向当地数据保护监管机构投诉。",
          "作为中国境内的个人信息主体，您有权依法行使《个人信息保护法》等规定的权利；您也可通过上述方式与我们联系。",
        ],
      },
      {
        heading: "十一、未成年人",
        paragraphs: [
          "本网站面向商业用户。我们无意收集未满十四周岁未成年人（或当地法律规定的其他年龄）的个人信息。若您发现我们收集了该等信息，请尽快联系我们，我们将依法删除。",
        ],
      },
      {
        heading: "十二、第三方链接",
        paragraphs: [
          "本网站可能含有指向第三方网站的链接。我们对第三方的隐私做法不承担责任；请您在提供个人信息前阅读其隐私政策。",
        ],
      },
      {
        heading: "十三、政策更新",
        paragraphs: [
          "我们可能不时更新本政策，并在本页面发布修订版本及新的“最近更新”日期。如修订对您的权利有重大影响，我们将依法以显著方式提示或根据法律要求重新取得同意。",
        ],
      },
    ],
  },
};
