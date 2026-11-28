if (!customElements.get('komma-drawing')) {
  customElements.define('komma-drawing', class extends HTMLElement {
    connectedCallback() {
      this.generation = (this.generation || 0) + 1;
      if (this.played) return;
      const generation = this.generation;
      const image = this.querySelector('.kd-static');
      this.motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (!image || this.motion.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
      this.onMotion = () => { if (this.motion.matches) this.finish(); };
      this.motion.addEventListener('change', this.onMotion);
      image.decode().then(() => {
        if (!this.isConnected || generation !== this.generation || this.motion.matches) return;
        this.setAttribute('data-animating', '');
        this.observer = new IntersectionObserver(entries => {
          if (entries.some(entry => entry.isIntersecting)) {
            this.observer.disconnect();
            this.play();
          }
        }, { threshold: 0.2 });
        this.observer.observe(this);
      }).catch(() => this.finish());
    }
    play() {
      if (this.played) return;
      this.played = true;
      const duration = Math.max(1000, Math.min(6000, Number(this.dataset.duration) || 3000));
      const scale = duration / 3250;
      this.animations = [];
      const groups = [
        ['.kd-blue-stroke', [[180,460],[1280,540],[2550,650]]],
        ['.kd-brown-stroke', [[0,400],[200,450],[650,500],[750,500],[1180,400],[1280,520],[1550,380],[1800,400],[1900,520],[2170,380],[2500,500],[2650,500],[2980,270]]]
      ];
      groups.forEach(([selector, timings]) => {
        this.querySelectorAll(selector).forEach((path, index) => {
          const [delay, length] = timings[index];
          this.animations.push(path.animate(
            [{ strokeDashoffset: '1000' }, { strokeDashoffset: '0' }],
            { delay: delay * scale, duration: length * scale, fill: 'forwards', easing: 'cubic-bezier(.35,0,.25,1)' }
          ));
        });
      });
      Promise.all(this.animations.map(animation => animation.finished)).then(() => this.finish()).catch(() => {});
    }
    finish() {
      this.played = true;
      this.removeAttribute('data-animating');
      this.observer?.disconnect();
      this.animations?.forEach(animation => animation.cancel());
      if (this.onMotion) this.motion?.removeEventListener('change', this.onMotion);
    }
    disconnectedCallback() {
      this.generation = (this.generation || 0) + 1;
      this.finish();
    }
  });
}
