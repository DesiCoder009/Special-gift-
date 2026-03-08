import { motion } from "framer-motion";
import friend1 from "@/assets/friend-1.png";
import friend2 from "@/assets/friend-2.png";
import friend3 from "@/assets/friend-3.png";
import friend4 from "@/assets/friend-4.png";

const photos = [friend1, friend2, friend3, friend4];
const rotations = [-3, 2, -2, 3];

const memories = [
  "All the jokes we cracked that nobody else understood 😂",
  "Those 2-3 events we went to together — absolute chaos & fun 🎉",
  "One whole semester of unforgettable friendship 💛",
  "Missing those college hallway conversations 🏫",
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" as const },
  }),
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Floating petals */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="fixed text-2xl pointer-events-none select-none z-0"
          initial={{ x: `${Math.random() * 100}vw`, y: -30, opacity: 0 }}
          animate={{
            y: "110vh",
            opacity: [0, 1, 1, 0],
            rotate: [0, 360],
            x: `${Math.random() * 100}vw`,
          }}
          transition={{
            duration: 8 + Math.random() * 6,
            repeat: Infinity,
            delay: Math.random() * 8,
            ease: "linear",
          }}
        >
          🌸
        </motion.div>
      ))}

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-muted-foreground font-body text-lg tracking-widest uppercase mb-4"
        >
          March 8, 2026
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary leading-tight"
        >
          Happy Women's Day,
          <br />
          <span className="text-gold">Anushka!</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-6 max-w-lg text-muted-foreground font-body text-lg md:text-xl italic"
        >
          "Here's to strong women. May we know them. May we be them. May we raise them."
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-10"
        >
          <span className="text-4xl">↓</span>
        </motion.div>
      </section>

      {/* Photo Gallery */}
      <section className="relative z-10 py-20 px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-4xl md:text-5xl text-center font-bold text-foreground mb-16"
        >
          The One & Only <span className="text-primary">Anushka</span> ✨
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
          {photos.map((src, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              whileHover={{ scale: 1.05, rotate: 0 }}
              className="relative"
              style={{ rotate: `${rotations[i]}deg` }}
            >
              <div className="bg-card p-3 rounded-lg shadow-lg border border-border">
                <img
                  src={src}
                  alt={`Anushka ${i + 1}`}
                  className="w-52 h-64 md:w-60 md:h-72 object-cover rounded-md"
                  loading="lazy"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Memories List */}
      <section className="relative z-10 py-20 px-6 bg-accent/40">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-4xl md:text-5xl text-center font-bold text-foreground mb-12"
        >
          Things I <span className="text-gold">Remember</span> 💭
        </motion.h2>

        <div className="max-w-2xl mx-auto space-y-6">
          {memories.map((mem, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="bg-card border border-border rounded-lg p-6 shadow-sm"
            >
              <p className="font-body text-lg text-foreground">{mem}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Message */}
      <section className="relative z-10 py-24 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto bg-card border border-border rounded-2xl p-10 shadow-lg"
        >
          <p className="text-5xl mb-6">💐</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-6">
            A Little Note
          </h2>
          <p className="font-body text-lg text-muted-foreground leading-relaxed mb-4">
            Anushka, it's only been one semester but honestly it feels like we've been friends
            for way longer. From all the jokes to the events we went to together — every moment
            was iconic.
          </p>
          <p className="font-body text-lg text-muted-foreground leading-relaxed mb-4">
            Even though we haven't been together recently, know that you're genuinely
            appreciated. You bring so much energy and joy wherever you go.
          </p>
          <p className="font-body text-xl text-foreground font-semibold mt-8">
            Happy Women's Day! You're amazing. 🌟
          </p>
          <p className="font-body text-muted-foreground mt-4 italic">
            — Nayansh
          </p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center">
        <p className="text-muted-foreground font-body text-sm">
          Made with 💛 by Nayansh • Happy Women's Day 2026
        </p>
      </footer>
    </div>
  );
};

export default Index;
