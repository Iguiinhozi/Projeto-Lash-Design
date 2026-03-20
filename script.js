 const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    function toggleMenu() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }
    
    hamburger.addEventListener('click', toggleMenu);
    
    // Fecha menu clicando fora
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Fecha menu ao clicar nos links
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // 🚀 SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // 📱 FORMULÁRIO WHATSAPP AUTOMÁTICO
   const whatsappNumber = '15996402136';
    const form = document.querySelector('.contato-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nome = this.querySelector('input[type="text"]').value;
            const telefone = this.querySelector('input[type="tel"]').value;
            const servico = this.querySelector('select').value;
            const mensagem = this.querySelector('textarea').value;
            
            // Mensagem personalizada para WhatsApp
            const msg = `👋 *Olá Lash Design!*%0A%0A` +
                       `👤 *Nome:* ${nome}%0A` +
                       `📱 *WhatsApp:* ${telefone}%0A` +
                       `💅 *Serviço:* ${servico}${mensagem ? `%0A%0A📝 *Mensagem:* ${mensagem}` : ''}%0A%0A` +
                       `⏰ *Quero agendar meu horário!* ✨`;
            
            // SUBSTITUA PELO SEU NÚMERO (sem espaços ou traços)
            const whatsappNumber = '5511999999999'; // ← MUDE AQUI!
            
            window.open(`https://wa.me/${whatsappNumber}?text=${msg}`, '_blank');
            
            // Limpa formulário
            this.reset();
            
            // Feedback visual
            const button = this.querySelector('button');
            const originalText = button.textContent;
            button.textContent = '✅ Enviado!';
            button.style.background = '#4CAF50';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = '#E91E63';
            }, 3000);
        });
    }
    
    // ✨ ANIMAÇÕES SCROLL (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }
        });
    }, observerOptions);
    
    // Elementos para animar
    document.querySelectorAll('.servico-card, .galeria-item, .stat, .info-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px) scale(0.95)';
        el.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        observer.observe(el);
    });
    
    // 🌟 HEADER FIXO COM EFEITO
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 5px 30px rgba(0,0,0,0.15)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        }
    });
    
    // 💫 BOTÕES FLUTUANTES
    document.querySelectorAll('.cta-button').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // 🎨 GALERIA INTERATIVA
    document.querySelectorAll('.galeria-item').forEach(item => {
        item.addEventListener('mousemove', function(e) {
            const overlay = this.querySelector('.overlay');
            overlay.style.transform = 'translateY(0)';
        });
        
        item.addEventListener('mouseleave', function() {
            const overlay = this.querySelector('.overlay');
            overlay.style.transform = 'translateY(100%)';
        });
    });
    
    // 📊 COUNTER ANIMADO (Estatísticas)
    function animateCounters() {
        const counters = document.querySelectorAll('.stat h3');
        counters.forEach(counter => {
            const target = parseInt(counter.textContent.replace('+', ''));
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.floor(current) + '+';
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target + '+';
                }
            };
            
            observer.observe(counter.parentElement);
        });
    }
    
    // Executa contador quando stats aparecerem
    document.querySelectorAll('.stats').forEach(stats => {
        observer.observe(stats);
    });
    
    // 🌙 MODO DARK (Opcional - botão futuro)
    // document.getElementById('dark-toggle')?.addEventListener('click', toggleDarkMode);
    
    console.log('🚀 Lash Design Site carregado com sucesso!');