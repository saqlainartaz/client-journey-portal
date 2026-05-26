export function ResponsiveStyles() {
  return (
    <style>{`
      @media (max-width: 1200px) {
        .topnav-support-label { display:none !important; }
        .topnav-submit-label { display:none !important; }
        .topnav-user-meta { display:none !important; }
      }
      @media (max-width: 1024px) {
        .topnav-user { display:none !important; }
        .resp-stack { grid-template-columns: 1fr !important; }
      }
      @media (max-width: 820px) {
        .topnav-desktop { display:none !important; }
        .mobile-bottom-nav { display:flex !important; }
        main { padding-bottom: 90px !important; }
        .resp-stack-3 { grid-template-columns: 1fr !important; }
        .resp-pad { padding-left: 20px !important; padding-right: 20px !important; }
        .resp-hero { font-size: clamp(48px, 14vw, 88px) !important; }
        .resp-stepper { grid-template-columns: repeat(2, 1fr) !important; row-gap: 28px !important; }
        .resp-stepper-line { display:none !important; }
        .resp-card-pad { padding: 22px !important; }
        .resp-hide-mobile { display:none !important; }
        .resp-2col { grid-template-columns: 1fr !important; }
      }
    `}</style>
  );
}
