import ResetTournament from "./components/auction/ResetTournament";
import UndoLastAuction from "./components/auction/UndoLastAuction";
import AdminStats from "./AdminStats";
import AuctionManager from "./components/auction/AuctionManager";
import AuctionPanel from "./components/auction/AuctionPanel";
import PlayerList from "./PlayerList";
import ExcelImport from "./ExcelImport";
import CaptainManager from "./CaptainManager";
import ShowCaptainsButton from "./ShowCaptainsButton";
export default function Dashboard({ userData }) {
  if (userData.role === "admin") {
    return (
      <div style={{ padding: 20 }}>
        <h1>Dashboard Admin</h1>
        <AdminStats />
        <CaptainManager />
	<AuctionManager />
  <ShowCaptainsButton />
  <UndoLastAuction />
  <ResetTournament />
        <p>Benvenuto {userData.name}</p>

        <ExcelImport />
	<PlayerList />
        <h2>Asta FantAmatoriale</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Dashboard Allenatore</h1>

      <p>Benvenuto {userData.name}</p>

      <p>Crediti: {userData.credits}</p>

<p>Giocatori acquistati: {userData.playersBought}</p>

<AuctionPanel userData={userData} />
    </div>
  );
}

