import type { SiteContent } from './types.js';

export const seedContent: SiteContent = {
  hero: {
    eyebrow: 'KẾ TOÁN · KIỂM TOÁN · TƯ VẤN',
    companyName: 'CÔNG TY TNHH KIỂM TOÁN VÀ TƯ VẤN THANH ĐỨC',
    description:
      'Đồng hành cùng doanh nghiệp bằng dịch vụ kế toán, kiểm toán và tư vấn chuyên nghiệp từ năm 2002.',
    taxId: '0302644392',
    address: 'Tầng 5, toà nhà 97 Nguyễn Công Trứ, P.Sài Gòn, Tp.HCM',
    imageUrl: '/images/cityscape.jpg',
  },
  about: {
    title: 'Về Chúng tôi',
    body: 'Được thành lập từ năm 2002, chúng tôi tự hào là một trong các công ty cung cấp dịch vụ kế toán, kiểm toán và tư vấn uy tín trong ngành tại Việt Nam. Dựa trên các nguyên tắc tâm, chuyên nghiệp, bảo mật và tuân thủ đạo đức nghề nghiệp, cùng với đội ngũ là những người được đào tạo chuyên sâu về kế toán, kiểm toán và thuế, giàu kinh nghiệm làm việc với mục tiêu nhằm cung cấp dịch vụ chất lượng, kịp thời và đáng tin cậy.',
    imageUrl: '/images/about-team.jpg',
  },
  services: {
    title: 'Dịch vụ của chúng tôi',
    items: [
      {
        id: 'svc-audit',
        icon: 'audit',
        label: 'FINANCIAL AUDIT',
        title: 'Dịch vụ kiểm toán',
        description: 'Chuyên nghiệp, tận tâm',
      },
      {
        id: 'svc-accounting',
        icon: 'accounting',
        label: 'ACCOUNTING',
        title: 'Dịch vụ kế toán',
        description: 'Chất lượng, kịp thời, đáng tin cậy',
      },
      {
        id: 'svc-tax',
        icon: 'tax',
        label: 'TAX CALCULATOR',
        title: 'Tư vấn thuế và tài chính',
        description: 'Toàn thể, tối ưu hoá rủi ro',
      },
      {
        id: 'svc-ma',
        icon: 'ma',
        label: 'M&A',
        title: 'Tư vấn mua bán sáp nhập (M&A)',
        description: 'Tối đa hoá giá trị thương vụ',
      },
    ],
  },
  reasons: {
    title: 'Vì sao lựa chọn chúng tôi?',
    items: [
      {
        id: 'rsn-experts',
        icon: 'experts',
        title: 'Đội ngũ chuyên gia giàu kinh nghiệm',
        description:
          'Tất cả thành viên ban giám đốc và kiểm toán viên đều là những chuyên gia giàu kinh nghiệm và có nhiều năm công tác trong nhiều lĩnh vực ngành nghề; nên chúng tôi tự tin vào năng lực chuyên môn, sự am hiểu về môi trường kinh doanh tại Việt Nam và yêu cầu của khách hàng.',
      },
      {
        id: 'rsn-training',
        icon: 'training',
        title: 'Đội ngũ nhân viên được đào tạo bài bản, chuyên nghiệp',
        description:
          'Tất cả các nhân viên tại THANH DUC đều được tuyển chọn kỹ gạo và thường xuyên được, toan đốn, đào tạo chuyên môn qua các chương trình đào tạo của ACCA, CPA Australia; Hiệp hội kiểm toán viên hành nghề (VACPA); Hiệp hội tư vấn thuế (VTCA); Bộ Tài Chính, các tổ chức quốc tế và đào tạo nội bộ. Bên cạnh việc tập trung đào tạo các kỹ năng chuyên môn, chúng tôi còn tập trung đào tạo các kỹ năng tổ chức quản lý.',
      },
      {
        id: 'rsn-law',
        icon: 'law',
        title: 'Hiểu biết sâu rộng về pháp luật Việt Nam và quốc tế',
        description:
          'Với kinh nghiệm tích luỹ sau nhiều năm làm việc với các công ty trong nước và quốc tế, các chuyên gia tại THANH DUC am hiểu tương tận về thuế, hệ thống tài chính – kế toán và pháp luật về kinh tế cũng như pháp luật chuyên ngành riêng của các doanh nghiệp tại Việt Nam cũng như các quy định, chuẩn mực quốc tế. Chính sự am hiểu và kinh nghiệm thực tế nêu chúng tôi hoàn toàn có khả năng phối hợp cùng các cơ quan chức năng để giải quyết nhu cầu về dịch vụ mà vẫn đảm bảo lợi ích của khách hàng.',
      },
      {
        id: 'rsn-cost',
        icon: 'cost',
        title: 'Chi phí hợp lý',
        description:
          'Với mong muốn thiết lập mối quan hệ lâu dài với khách hàng, chúng tôi cam kết mang lại dịch vụ chất lượng cao với chi phí dịch vụ hợp lý. Tại THANH DUC, chúng tôi thực sự coi trọng lợi ích và sự hài lòng của khách hàng.',
      },
    ],
  },
  team: {
    title: 'ĐỘI NGŨ KIỂM TOÁN VIÊN',
    items: [
      {
        id: 'tm-ha',
        name: 'Trịnh Thị Thanh Hà',
        photoUrl: '/images/team-1.jpg',
        bullets: [
          'Cử nhân Đại học Kinh tế Tp.HCM, Đại học Ngoại ngữ Hà Nội, Đại học Luật Tp.HCM',
          'Chứng chỉ kiểm toán viên',
          'Chủ tịch Hội đồng thành viên công ty',
        ],
      },
      {
        id: 'tm-long',
        name: 'Đào Vũ Thiên Long',
        photoUrl: '/images/team-2.jpg',
        bullets: [
          'Cử nhân Đại học Kinh tế TP.HCM',
          'Chứng chỉ kiểm toán viên',
          'Giám đốc, người đại diện theo pháp luật của công ty',
        ],
      },
      {
        id: 'tm-tuyen',
        name: 'Nguyễn Ngọc Tuyền',
        photoUrl: '/images/team-3.jpg',
        bullets: [
          'Cử nhân Đại học Tài chính kế toán Tp.HCM, Đại học Luật Tp.HCM',
          'Chứng chỉ kiểm toán viên',
        ],
      },
      {
        id: 'tm-thuy',
        name: 'Hoàng Thị Xuân Thuý',
        photoUrl: '/images/team-4.jpg',
        bullets: [
          'Cử nhân Đại học Tài chính Kế toán Tp.HCM',
          'Chứng chỉ kiểm toán viên',
        ],
      },
      {
        id: 'tm-hue',
        name: 'Chu Thị Huệ',
        photoUrl: '/images/team-5.jpg',
        bullets: [
          'Cử nhân Đại học kinh tế - Luật',
          'Chứng chỉ kiểm toán viên',
        ],
      },
    ],
  },
  partners: {
    title: 'ĐỐI TÁC CỦA CHÚNG TÔI',
    items: [
      {
        id: 'pt-bachkhoa',
        name: 'Công ty TNHH SX TM DV Vận tải Bách Khoa',
        icon: 'truck',
        logoUrl: '',
      },
      {
        id: 'pt-hoanmy',
        name: 'Công ty CP Y khoa Hoàn Mỹ',
        icon: 'hospital',
        logoUrl: '',
      },
      {
        id: 'pt-hoanmy-sv',
        name: 'Công ty Cổ phần Dịch vụ Sức khỏe Hoàn Mỹ',
        icon: 'hospital',
        logoUrl: '',
      },
      {
        id: 'pt-piano',
        name: 'Công ty TNHH TM XNK Piano Nghệ Tâm',
        icon: 'piano',
        logoUrl: '',
      },
      {
        id: 'pt-sambu',
        name: 'Công ty TNHH Sambu Fine Việt Nam',
        icon: 'shoes',
        logoUrl: '',
      },
      {
        id: 'pt-dp',
        name: 'DP Systems Electronic Mechanical Technology Vietnam',
        icon: 'kit',
        logoUrl: '',
      },
      {
        id: 'pt-daixuyen',
        name: 'Công ty TNHH Mỹ nghệ Đại Xuyên',
        icon: 'craft',
        logoUrl: '',
      },
      {
        id: 'pt-tanquanglap',
        name: 'Công ty TNHH Tân Quang Lập',
        icon: 'bed',
        logoUrl: '',
      },
      {
        id: 'pt-thakral',
        name: 'Công ty TNHH Thakral Timepiece Việt Nam',
        icon: 'watch',
        logoUrl: '',
      },
    ],
  },
  cta: {
    headline:
      'Hãy để chúng tôi hỗ trợ để bạn có thể tập trung phát triển doanh nghiệp của mình.',
    imageUrl: '/images/cityscape.jpg',
  },
  contact: {
    title: 'Liên hệ',
    address: 'Tầng 5, toà nhà 97 Nguyễn Công Trứ, P.Sài Gòn, Tp.HCM',
    email: 'hanhto@thanhducco.com.vn',
    phone: '+84 908 834 420',
  },
};
