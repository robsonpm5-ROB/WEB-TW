
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-8 text-center text-slate-400 dark:text-slate-500 text-xs transition-colors">
      <p>© {currentYear} Teamwork Management System. Todos os direitos reservados.</p>
    </footer>
  );
};

export default Footer;
