"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import styles from "./ProfileImageContainer.module.css";
import { stripLocalePrefix } from "@/lib/locale";
import { useMessages } from "@/lib/messages-context";

const ProfileImageContainer = () => {
  const pathname = usePathname();
  const { messages } = useMessages();

  if (stripLocalePrefix(pathname) !== "/") {
    return null;
  }

  return (
    <>
      <Image
        src="/profile.png"
        alt={messages.alts.profile}
        width={450}
        height={700}
        priority
        className={styles.profileSm}
      />
      <Image
        src="/profile.png"
        alt={messages.alts.profile}
        width={600}
        height={1024}
        priority
        className={styles.profileMd}
      />
    </>
  );
};

export default ProfileImageContainer;
