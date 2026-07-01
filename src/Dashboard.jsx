import { useState } from "react";

import Layout from "@/components/layout/Layout";

import AuctionManager from "@/components/auction/AuctionManager";
import UndoLastAuction from "@/components/auction/UndoLastAuction";
import ResetTournament from "@/components/auction/ResetTournament";

import CaptainManager from "./CaptainManager";
import ShowCaptainsButton from "./ShowCaptainsButton";
import DashboardHome from "@/components/dashboard/DashboardHome";
import AdminStats from "./AdminStats";
import PlayerList from "./PlayerList";
import ExcelImport from "./ExcelImport";
import AuctionPanel from "@/components/auction/AuctionPanel";

export default function Dashboard({ userData }) {
  const [page, setPage] = useState("home");

  if (userData.role !== "admin") {
    return (
      <Layout userData={userData}>
        <h1>Dashboard Allenatore</h1>

        <p>Benvenuto {userData.name}</p>

        <p>Crediti: {userData.credits}</p>

        <p>Giocatori acquistati: {userData.playersBought}</p>
        <AuctionPanel userData={userData} />
      </Layout>
    );
  }

  return (
  <Layout
    userData={userData}
    page={page}
    setPage={setPage}
  >
    {page === "home" && <DashboardHome />}
    {page === "auction" && (
      <>
        <AuctionManager />
        <ShowCaptainsButton />
        <UndoLastAuction />
        <ResetTournament />
        <PlayerList />
      </>
    )}

    {page === "captains" && <CaptainManager />}

    {page === "players" && <PlayerList />}

    {page === "excel" && <ExcelImport />}
  </Layout>
);
}