 // small helpers
    const year = document.getElementById('year'); year.textContent = new Date().getFullYear();

    // Modal controls
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    document.getElementById('openLogin').addEventListener('click',()=>openModal(loginModal));
    document.getElementById('openSignUp').addEventListener('click',()=>openModal(signupModal));
    document.getElementById('closeLogin').addEventListener('click',()=>closeModal(loginModal));
    document.getElementById('closeSignup').addEventListener('click',()=>closeModal(signupModal));

    function openModal(el){ el.classList.add('show'); el.setAttribute('aria-hidden','false'); }
    function closeModal(el){ el.classList.remove('show'); el.setAttribute('aria-hidden','true'); }

    // Mobile panel + backdrop behavior
    const backdrop = document.getElementById('backdrop');
    const mobilePanel = document.getElementById('mobilePanel');
    const mMenu = document.getElementById('mMenu');
    const demoLoginToggle = document.getElementById('demoLoginToggle');
    const accountSummary = document.getElementById('accountSummary');

    let isLoggedIn = false; //  state
    function updateLoginState(){
      isLoggedIn = LoginToggle.checked;
      accountSummary.textContent = isLoggedIn ? 'Demo: You are logged in. Account balance: $1,200. Active plan: Crystal.' : 'You are not logged in. Toggle the "Demo logged-in" checkbox to simulate login.';
      // If on mobile and logged in: menu should open with a backdrop when requested.
      if(!isLoggedIn){ hideMobilePanel(); }
    }
    demoLoginToggle.addEventListener('change',updateLoginState);
    updateLoginState();

    function showMobilePanel(){
      // Only show backdrop if we're logged in AND on small screens
      if(window.matchMedia('(max-width:900px)').matches && isLoggedIn){ backdrop.classList.add('show'); }
      mobilePanel.classList.add('show');
    }
    function hideMobilePanel(){ backdrop.classList.remove('show'); mobilePanel.classList.remove('show'); }

    mMenu.addEventListener('click',()=>{
      if(mobilePanel.classList.contains('show')) hideMobilePanel(); else showMobilePanel();
    });
    backdrop.addEventListener('click',hideMobilePanel);

    // Mobile buttons open modals
    document.getElementById('mLoginBtn').addEventListener('click',()=>{ openModal(loginModal); hideMobilePanel(); });
    document.getElementById('mSignupBtn').addEventListener('click',()=>{ openModal(signupModal); hideMobilePanel(); });

    // Simple form handlers (demo only: no backend)
    document.getElementById('loginForm').addEventListener('submit',(e)=>{
      e.preventDefault();
      // Here you would call your backend API to authenticate
      alert('Demo login submitted — implement your backend to authenticate.');
      closeModal(loginModal);
    });
    document.getElementById('signupForm').addEventListener('submit',(e)=>{
      e.preventDefault();
      alert('Demo signup submitted — implement your backend to create the account.');
      closeModal(signupModal);
    });

    // Quick nav
    document.getElementById('ctaPlans').addEventListener('click',()=>{ location.hash='#plans'; window.scrollTo({top:200,behavior:'smooth'}) });

    // Accessibility: close modals with Escape
    window.addEventListener('keydown',(e)=>{ if(e.key==='Escape'){ closeModal(loginModal); closeModal(signupModal); hideMobilePanel(); } });

    // On resize, ensure backdrop/panel are consistent
    window.addEventListener('resize',()=>{ if(!window.matchMedia('(max-width:900px)').matches) hideMobilePanel(); });
    
    function toggleMenu() {
            document.getElementById("nav-menu").classList.toggle("active");
            document.querySelector(".hamburger").classList.toggle("open");
    }

    function closeMenu() {
            document.getElementById("nav-menu").classList.remove("active");
            document.querySelector(".hamburger").classList.remove("open");
    }
    