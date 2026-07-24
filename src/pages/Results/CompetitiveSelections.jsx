import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';

export const CompetitiveSelections = () => {
  const [activeTab, setActiveTab] = useState("JEE");

  const tabs = ["JEE", "NEET", "CUET", "Olympiads"];

  const data = {
    "JEE": [
      { name: "Rahul S.", rank: "AIR 45", college: "IIT Bombay", score: "99.99 PR" },
      { name: "Amit K.", rank: "AIR 120", college: "IIT Delhi", score: "99.95 PR" },
      { name: "Pooja M.", rank: "AIR 340", college: "IIT Kanpur", score: "99.80 PR" },
      { name: "Vikas T.", rank: "AIR 512", college: "NIT Trichy", score: "99.65 PR" }
    ],
    "NEET": [
      { name: "Priya P.", rank: "AIR 112", college: "AIIMS Delhi", score: "710/720" },
      { name: "Sneha R.", rank: "AIR 250", college: "MAMC Delhi", score: "700/720" },
      { name: "Karan B.", rank: "AIR 480", college: "AFMC Pune", score: "685/720" },
      { name: "Nisha V.", rank: "AIR 890", college: "KGMU Lucknow", score: "670/720" }
    ],
    "CUET": [
      { name: "Ananya S.", rank: "100 PR", college: "SRCC, DU", score: "800/800" },
      { name: "Rohan D.", rank: "99.9 PR", college: "Hindu College", score: "795/800" },
      { name: "Kriti A.", rank: "99.8 PR", college: "St. Stephen's", score: "790/800" },
      { name: "Aryan C.", rank: "99.5 PR", college: "LSR", score: "780/800" }
    ],
    "Olympiads": [
      { name: "Vedant R.", rank: "Gold Medal", college: "INMO", score: "Scholar" },
      { name: "Tarun S.", rank: "Silver Medal", college: "NSEP", score: "Scholar" },
      { name: "Megha L.", rank: "State Rank 1", college: "NTSE", score: "Scholar" },
      { name: "Rishabh K.", rank: "State Rank 3", college: "KVPY", score: "Scholar" }
    ]
  };

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center mb-12">
          <SectionHeading>Competitive Exam Selections</SectionHeading>
        </div>

        {/* Custom Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 ${
                activeTab === tab 
                  ? "bg-primary text-white shadow-lg shadow-primary/30" 
                  : "bg-card border border-border text-text-secondary hover:border-primary/50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div layout className="min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {data[activeTab].map((student, idx) => (
                <div key={idx} className="bg-card border border-border rounded-2xl p-6 relative overflow-hidden group hover:border-primary hover:shadow-medium transition-all">
                  <div className="absolute top-0 right-0 bg-accent text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
                    {student.score}
                  </div>
                  <h4 className="text-xl font-bold font-heading text-text-primary mb-1 mt-2">{student.name}</h4>
                  <div className="text-primary font-bold text-lg mb-4">{student.rank}</div>
                  <div className="text-sm text-text-secondary border-t border-border pt-4">
                    Selected for <br />
                    <span className="font-bold text-text-primary">{student.college}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
};
