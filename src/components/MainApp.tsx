import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Home,
  Users,
  Calendar,
  MessageCircle,
  Trophy,
  Bell,
} from "lucide-react";
import TopBar from "./TopBar";
import HomePage from "./pages/HomePage";
import TeamsPage from "./pages/TeamsPage";
import EventsPage from "./pages/EventsPage";
import ChatsPage from "./pages/ChatsPage";
import ProfilePage from "./pages/ProfilePage";
import LeaderboardPage from "./pages/LeaderboardPage";
import CreatePostModal from "./CreatePostModal";
import NotificationPanel from "./NotificationPanel";

interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  location: string;
  company: string;
  position: string;
  experience: number;
  skillsToTeach: string[];
  skillsToLearn: string[];
  skillSwapCount: number;
  rating: number;
  reviewCount: number;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  achievements: string[];
  joinedDate: string;
}

interface MainAppProps {
  user: User;
  onLogout: () => void;
  theme: string;
  onThemeChange: (
    theme: "dark" | "light" | "pink" | "blue",
  ) => void;
}

type ActivePage =
  | "home"
  | "teams"
  | "events"
  | "chats"
  | "profile"
  | "leaderboard";

export default function MainApp({
  user,
  onLogout,
  theme,
  onThemeChange,
}: MainAppProps) {
  const [activePage, setActivePage] =
    useState<ActivePage>("home");
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showNotifications, setShowNotifications] =
    useState(false);
  const [selectedProfileId, setSelectedProfileId] = useState<
    string | null
  >(null);

  const navigationItems = [
    { id: "home", icon: Home, label: "Home" },
    { id: "teams", icon: Users, label: "Teams" },
    { id: "events", icon: Calendar, label: "Events" },
    { id: "chats", icon: MessageCircle, label: "Chats" },
    { id: "leaderboard", icon: Trophy, label: "Leaderboard" },
  ];

  const handleProfileClick = (profileId?: string) => {
    if (profileId && profileId !== user.id) {
      setSelectedProfileId(profileId);
    } else {
      setSelectedProfileId(null);
    }
    setActivePage("profile");
  };

  const handleOpenTeamChat = (team: any) => {
    setActivePage("chats");
    // You could pass the team info to the chats page here
  };

  const renderPage = () => {
    switch (activePage) {
      case "home":
        return (
          <HomePage
            user={user}
            onProfileClick={handleProfileClick}
            onSkillSwapRequest={(userId: string) => {
              // Handle skill swap request
              console.log("Skill swap request to:", userId);
            }}
          />
        );
      case "teams":
        return (
          <TeamsPage
            user={user}
            onProfileClick={handleProfileClick}
            onOpenTeamChat={handleOpenTeamChat}
          />
        );
      case "events":
        return <EventsPage user={user} />;
      case "chats":
        return <ChatsPage user={user} />;
      case "leaderboard":
        return (
          <LeaderboardPage
            user={user}
            onProfileClick={handleProfileClick}
          />
        );
      case "profile":
        return (
          <ProfilePage
            user={user}
            profileId={selectedProfileId}
            onLogout={onLogout}
            onBack={() => setActivePage("home")}
            theme={theme}
            onThemeChange={onThemeChange}
            onProfileClick={handleProfileClick}
          />
        );
      default:
        return (
          <HomePage
            user={user}
            onProfileClick={handleProfileClick}
            onSkillSwapRequest={(userId: string) => {
              console.log("Skill swap request to:", userId);
            }}
          />
        );
    }
  };

  return (
    <div className="h-screen w-full bg-background fixed inset-0">
      {/* Top Bar - Hide on profile page */}
      {activePage !== "profile" && (
        <div className="absolute top-0 left-0 right-0 z-10">
          <TopBar
            user={user}
            onProfileClick={() => handleProfileClick()}
            onCreatePost={() => setShowCreatePost(true)}
            onNotificationsClick={() =>
              setShowNotifications(true)
            }
            showCreatePost={activePage === "home"}
          />
        </div>
      )}

      {/* Main Content */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          top: activePage !== "profile" ? "80px" : "0px",
          bottom: "72px",
        }}
      >
        <motion.div
          key={activePage}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="h-full w-full"
        >
          {renderPage()}
        </motion.div>
      </div>

      {/* Bottom Navigation - Fixed to absolute bottom */}
      <div className="fixed bottom-0 left-0 right-0 h-18 bg-card/95 backdrop-blur-xl border-t border-border px-4 py-2 z-50">
        <div className="flex items-center justify-around h-full">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;

            return (
              <motion.button
                key={item.id}
                onClick={() =>
                  setActivePage(item.id as ActivePage)
                }
                className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 relative ${
                  isActive
                    ? "bg-primary/20 text-primary"
                    : "text-muted-foreground hover:text-card-foreground"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  animate={
                    isActive ? { scale: [1, 1.2, 1] } : {}
                  }
                  transition={{ duration: 0.3 }}
                >
                  <Icon size={20} />
                </motion.div>
                <span className="text-xs mt-1">
                  {item.label}
                </span>

                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full"
                    layoutId="activeIndicator"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Create Post Modal */}
      {showCreatePost && (
        <CreatePostModal
          onClose={() => setShowCreatePost(false)}
          user={user}
        />
      )}

      {/* Notification Panel */}
      <NotificationPanel
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        onProfileClick={handleProfileClick}
      />
    </div>
  );
}