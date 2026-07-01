import { useState } from "react";
import {
  AppShell,
  Burger,
  Group,
  NavLink,
  ScrollArea,
  Title,
  Box,
} from "@mantine/core";

import {
  IconHome,
  IconHammer,
  IconUsers,
  IconUserStar,
  IconFileImport,
  IconTrophy,
  IconChartBar,
  IconSettings,
} from "@tabler/icons-react";

const menu = [
  {
    id: "home",
    label: "Dashboard",
    icon: IconHome,
  },
  {
    id: "auction",
    label: "Asta",
    icon: IconHammer,
  },
  {
    id: "captains",
    label: "Capitani",
    icon: IconUserStar,
  },
  {
    id: "players",
    label: "Giocatori",
    icon: IconUsers,
  },
  {
    id: "excel",
    label: "Import Excel",
    icon: IconFileImport,
  },
  {
    id: "tournament",
    label: "Torneo",
    icon: IconTrophy,
  },
  {
    id: "stats",
    label: "Statistiche",
    icon: IconChartBar,
  },
  {
    id: "settings",
    label: "Impostazioni",
    icon: IconSettings,
  },
];

export default function Layout({
  userData,
  page,
  setPage,
  children,
}) {
  const [opened, setOpened] = useState(true);

  return (
    <AppShell
      navbar={{
        width: 260,
        breakpoint: "sm",
        collapsed: {
          mobile: !opened,
        },
      }}
      header={{
        height: 70,
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group
          justify="space-between"
          h="100%"
          px="md"
        >
          <Group>
            <Burger
              opened={opened}
              onClick={() =>
                setOpened(!opened)
              }
              hiddenFrom="sm"
            />

            <Title order={3}>
              ⚽ FantAmatoriale Manager
            </Title>
          </Group>

          <strong>
            {userData.name}
          </strong>
        </Group>
      </AppShell.Header>

      {setPage && (
  <AppShell.Navbar p="md">
    <Title order={4} mb="lg">
      Menu
    </Title>

    <ScrollArea>
      {menu.map((item) => (
        <NavLink
          key={item.id}
          label={item.label}
          leftSection={<item.icon size={18} />}
          active={page === item.id}
          onClick={() => setPage(item.id)}
        />
      ))}
    </ScrollArea>
  </AppShell.Navbar>
)}

      <AppShell.Main>
        <Box>{children}</Box>
      </AppShell.Main>
    </AppShell>
  );
}