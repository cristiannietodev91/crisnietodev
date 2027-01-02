"use client";

import React from "react";
import SoftSkillsCard from "../card/SoftSkillsCard";
import styles from "./SoftSkillContainer.module.css";
import { FaGraduationCap, FaLaptopCode, FaPeopleCarry } from "react-icons/fa";
import { useMessages } from "@/lib/messages-context";

const SoftSkillContainer = () => {
  const { messages } = useMessages();
  return (
    <div className={styles.softSkillsContainer}>
      <SoftSkillsCard
        text={messages.about.selfTaught}
        alt={messages.about.selfTaughtAlt}
        icon={FaGraduationCap}
      ></SoftSkillsCard>
      <SoftSkillsCard
        text={messages.about.problemSolving}
        alt={messages.about.problemSolvingAlt}
        icon={FaLaptopCode}
      ></SoftSkillsCard>
      <SoftSkillsCard
        text={messages.about.teamwork}
        alt={messages.about.teamworkAlt}
        icon={FaPeopleCarry}
      ></SoftSkillsCard>
    </div>
  );
};

export default SoftSkillContainer;
