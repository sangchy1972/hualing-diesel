export type LegalSection = { heading: string; paragraphs: string[] };

export type TermsContent = {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
};

export const termsOfService: Record<"en" | "zh", TermsContent> = {
  en: {
    title: "Terms of Service",
    lastUpdated: "Last updated: May 4, 2026",
    intro:
      "These Terms of Service (“Terms”) govern your access to and use of the website operated by Jiujiang Hualing Co., Ltd. (“Hualing,” “we,” “us,” or “our”) and related online services. By using our website, you agree to these Terms. If you do not agree, please do not use the site.",
    sections: [
      {
        heading: "1. Company and contact",
        paragraphs: [
          "Jiujiang Hualing Co., Ltd. is a manufacturer and supplier of diesel fuel injection components and related products, including fuel pumps, injection pumps, high-pressure pumps, and related parts. We are located in Jiujiang City, Jiangxi Province, China.",
          "For questions about these Terms: sales@hualing-diesel.com · Phone: +86 138-7927-9718.",
        ],
      },
      {
        heading: "2. Nature of our website",
        paragraphs: [
          "Our website provides company and product information, technical references (such as OEM numbers and applications), and tools to request quotations. It is intended for business users—distributors, workshops, fleet operators, and other commercial purchasers—not for individual consumers in a retail capacity.",
          "Nothing on this website constitutes an offer to sell. Product descriptions, specifications, images, and compatibility information are for general reference only and may be updated without notice. Final specifications, availability, pricing, lead times, packaging, and contractual terms are confirmed only in a written order confirmation, proforma invoice, or formal sales contract signed by both parties, as applicable.",
        ],
      },
      {
        heading: "3. Quotes and inquiries",
        paragraphs: [
          "Quote requests submitted through our website, email, or messaging channels are invitations for us to respond with non-binding commercial terms unless we expressly state otherwise. We may decline any inquiry without liability.",
          "You are responsible for the accuracy of information you provide (including OEM numbers, engine models, and quantities). Incorrect or incomplete information may affect quotations, fitment, and regulatory compliance.",
        ],
      },
      {
        heading: "4. Orders, payment, and title",
        paragraphs: [
          "A binding sale arises only when we accept your order in writing (including by email) and any agreed deposit or payment terms are met. Incoterms®, delivery points, and risk transfer are as stated in the applicable contract or invoice.",
          "Unless otherwise agreed in writing, prices are in the currency stated on our invoice, exclusive of taxes, duties, freight, and insurance. You are responsible for import licenses, customs clearance, and local taxes in your country.",
        ],
      },
      {
        heading: "5. Export, import, and compliance",
        paragraphs: [
          "Our products may be subject to export controls, sanctions, and trade restrictions in China and in your jurisdiction. You represent that you will not use, resell, or re-export products in violation of applicable laws. You are solely responsible for determining whether products suit your application and meet safety, emissions, and homologation requirements where you operate.",
        ],
      },
      {
        heading: "6. Intellectual property",
        paragraphs: [
          "Trademarks, logos, product photography, site design, text layout, and other content on this website are owned by Hualing or used under license. OEM numbers and references to third-party engine or vehicle brands are used to identify applications only; ownership of those marks remains with their respective owners. You may not copy, scrape, or reuse our content for commercial purposes without our prior written consent.",
        ],
      },
      {
        heading: "7. Acceptable use",
        paragraphs: [
          "You agree not to misuse the website: no unlawful activity, no attempts to breach security, no automated scraping that degrades our systems, no transmission of malware, and no use of our inquiry tools to send spam or fraudulent requests.",
        ],
      },
      {
        heading: "8. Disclaimer of warranties",
        paragraphs: [
          "Information on this website is provided “as is” and “as available” to the maximum extent permitted by law. We disclaim implied warranties of merchantability, fitness for a particular purpose, and non-infringement except where such disclaimers are not enforceable under your mandatory local law.",
        ],
      },
      {
        heading: "9. Limitation of liability",
        paragraphs: [
          "To the maximum extent permitted by applicable law, Hualing and its directors, employees, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or for loss of profits, data, or goodwill, arising from your use of the website or reliance on its content.",
          "Our total aggregate liability arising out of or relating to these Terms or the website (excluding liability under a separately signed sales contract) shall not exceed the greater of (a) the amount you paid us solely for website-related services in the twelve (12) months before the claim, or (b) one hundred U.S. dollars (USD 100), where such limitation is permitted by law.",
        ],
      },
      {
        heading: "10. Governing law and disputes",
        paragraphs: [
          "These Terms are governed by the laws of the People’s Republic of China, without regard to conflict-of-law rules, except where mandatory consumer or local protections in your jurisdiction cannot be waived (if applicable to you).",
          "Any dispute arising from these Terms or the website shall be submitted to the competent people’s court in Jiujiang City, Jiangxi Province, China, unless mandatory law requires otherwise or the parties have agreed in a separate contract to arbitration or another forum.",
        ],
      },
      {
        heading: "11. Changes",
        paragraphs: [
          "We may modify these Terms by posting an updated version on this page with a revised “Last updated” date. Continued use after changes constitutes acceptance of the revised Terms where permitted by law.",
        ],
      },
    ],
  },
  zh: {
    title: "服务条款",
    lastUpdated: "最近更新：2026年5月4日",
    intro:
      "本《服务条款》（下称“本条款”）适用于您访问和使用九江华铃有限公司（下称“华铃”“我们”）运营的网站及相关在线服务。使用本网站即表示您同意受本条款约束。若不同意，请勿使用本网站。",
    sections: [
      {
        heading: "一、公司与联系方式",
        paragraphs: [
          "九江华铃有限公司为柴油燃油喷射系统及相关零部件的制造商与供应商，产品范围包括燃油泵、燃油喷射泵、高压油泵及相关配件等。公司地址位于中国江西省九江市。",
          "如对本条款有疑问，请联系：sales@hualing-diesel.com，电话：+86 138-7927-9718。",
        ],
      },
      {
        heading: "二、网站性质",
        paragraphs: [
          "本网站用于展示公司与产品信息、技术参考（如OEM号、适用机型等）以及提供询价渠道，主要面向商业客户（如分销商、维修厂、车队用户等），不构成面向个人消费者的零售要约。",
          "网站上的任何内容均不构成出售要约。产品介绍、规格、图片及适用性说明仅供一般参考，我们可能随时更新且不另行通知。最终规格、供货能力、价格、交期、包装及合同条件以双方书面确认的订单、形式发票或正式销售合同为准。",
        ],
      },
      {
        heading: "三、询价与沟通",
        paragraphs: [
          "通过网站、电子邮件或即时通讯提交的询价，在我们另行明确声明前，仅用于我方回复商业条件，对双方一般不具有约束力；我们有权拒绝任何询价且不承担由此产生的责任。",
          "您应保证所提供信息（含OEM号、发动机型号、数量等）真实、准确；错误或遗漏可能影响报价、装配匹配及合规性。",
        ],
      },
      {
        heading: "四、订单、付款与所有权",
        paragraphs: [
          "只有在我们就订单作出书面（含电子邮件）接受，且双方约定的预付款或付款条件得到满足时，销售合同方对您产生约束力。贸易术语（如适用 Incoterms®）、交货地点及风险转移以合同或发票记载为准。",
          "除另有书面约定外，价格以我方法票所载币种为准，不含税费、关税、运费及保险费。您应自行负责进口许可、清关及所在地税款。",
        ],
      },
      {
        heading: "五、进出口与合规",
        paragraphs: [
          "相关产品可能受中国及您所在司法管辖区的出口管制、制裁等限制。您承诺不将产品用于违反适用法律之用途，亦不得违法再出口。您应自行确认产品适用于其预期用途，并符合当地安全、排放及认证要求。",
        ],
      },
      {
        heading: "六、知识产权",
        paragraphs: [
          "本网站中的商标、标识、产品图片、版式及编排等内容的知识产权归华铃所有或经合法授权使用。提及第三方品牌或OEM号仅用于说明配套用途，不表示华铃与该等权利人存在隶属或赞助关系。未经我们书面许可，不得为商业目的复制、爬取或再利用本网站内容。",
        ],
      },
      {
        heading: "七、合理使用",
        paragraphs: [
          "您同意不以任何违法方式使用本网站，包括但不限于：破坏安全措施、大量自动化抓取影响系统稳定、传播恶意程序、利用询价通道发送垃圾信息或欺诈内容等。",
        ],
      },
      {
        heading: "八、免责说明",
        paragraphs: [
          "在适用法律允许的最大范围内，本网站信息按“现状”和“可提供”的基础提供。除依法不得排除的情形外，我们不对适销性、特定用途适用性及不侵权等作默示担保。",
        ],
      },
      {
        heading: "九、责任限制",
        paragraphs: [
          "在适用法律允许的最大范围内，对于因使用本网站或信赖网站内容而产生的任何间接、附带、特殊、后果性或惩罚性损害，或利润、数据、商誉之损失，华铃及其董事、员工、关联公司不承担责任。",
          "就本条款或本网站所产生或与之相关的全部责任（另行签署的销售合同项下责任除外），我们的累计赔偿总额不超过（a）您在索赔前十二（12）个月内就与本网站直接相关的服务已向我方支付的金额，与（b）一百美元（USD 100）二者中的较高者，但以法律允许为限。",
        ],
      },
      {
        heading: "十、法律适用与争议解决",
        paragraphs: [
          "本条款的订立、效力与解释适用中华人民共和国法律（为避免疑义，不包括冲突规范）；如您所在地强制性法律有不同规定且不得通过协议排除的，以该强制性规定为准。",
          "因本条款或本网站引起的或与之相关的争议，应提交至中国江西省九江市有管辖权的人民法院诉讼解决，除非强制性法律另有要求或双方在其他合同中约定了仲裁或其他管辖。",
        ],
      },
      {
        heading: "十一、条款变更",
        paragraphs: [
          "我们可能不时修订本条款，并在本页面发布更新版本及新的“最近更新”日期。在法律允许范围内，您继续使用本网站即视为接受修订后的条款。",
        ],
      },
    ],
  },
};
