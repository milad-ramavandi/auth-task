"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import styles from "./page.module.scss";
import Button from "@/components/button";

const DashboardPage = () => {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/auth");
    }
  }, [user, router, isLoading]);

  if (isLoading || !user) return <p>Loading...</p>;

  return (
    <div className={styles.container}>
      <h1>Welcome to the Dashboard</h1>
      <p>
        Hello, {user?.name.first} {user?.name.last} 👋
      </p>
      <div>
        <Button
          label="logout"
          onClick={() => {
            logout();
            router.push("/auth");
          }}
        />
      </div>
    </div>
  );
};

export default DashboardPage;
