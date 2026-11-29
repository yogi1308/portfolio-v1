import styles from "../about-me.module.css";

export default function IntroText() {
  return (
    <div>
      <p className={`medium-font`}>
        YOOOOO!!!!<span className={`${styles.wave} cursor`}>👋</span>, I'm
        Shreetej Hadge. I'm currently a Computer Science Student at Arizona
        State University in my Junior Year. I like building cool projects, and
        learning more about the vast, endless field of Computer Science and
        Software Engineering. Currently, I am working a lot with C and also
        studying about machine learning while doing some web dev from time to
        time. I am also highly interested in Systems Programming, Embedded
        Systems, and Data Science (especially Sports Analytics).
        <p className={`medium-font`}>
          When I am not working most of my time goes in my .dotfiles and playing
          with my neovim config, exploring cool projects, trying out tools and
          interesting projects.
        </p>
      </p>
      <p className={`medium-font`}>
        Apart from that when I'm not on my computer, I spend my time swimming,
        watching basketball, catching up to the latest shows and movies and
        reading some manga. My goal is to simply build cool stuff and do cool
        things
        <span className={`${styles.cool} cursor`}>😎</span>
      </p>
    </div>
  );
}
