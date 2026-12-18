import { motion } from "framer-motion";
import { Heart, Globe, Trophy } from "lucide-react";
import { promotingQueensFiscalHost } from "@/constants/partnersData";

export default function ImpactStats() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-[var(--bg-secondary)] to-[var(--bg-primary)]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-6 text-[var(--text-primary)]">
            Fiscal Host Impact
          </h2>
          <p className="text-lg text-[var(--text-secondary)]">
            The reach of {promotingQueensFiscalHost.name}, ChessNCode’s current fiscal host.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {promotingQueensFiscalHost.stats.map((stat, index) => {
            const Icon = [Heart, Globe, Trophy][index];
            const color = ["var(--success)", "var(--info)", "var(--warning)"][index];
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="rounded-3xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-8 text-center shadow-sm transition-all duration-300 hover:shadow-lg"
              >
                <motion.div
                  className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: color }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Icon className="h-8 w-8 text-[var(--text-inverse)]" />
                </motion.div>
                <div className="mb-2 text-3xl font-bold" style={{ color }}>
                  {stat.value}
                </div>
                <div className="font-semibold text-[var(--text-secondary)]">
                  {stat.title}
                </div>
              </motion.div>
            );
          })}
        </div>
        <p className="mt-8 text-center text-sm text-[var(--text-secondary)]">
          {promotingQueensFiscalHost.graduateHighlight}
        </p>
      </div>
    </section>
  );
}
