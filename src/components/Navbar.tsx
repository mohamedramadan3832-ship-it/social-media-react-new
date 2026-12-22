
import {
  Navbar as HeroUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from "@heroui/navbar";
import { Link as HeroLink } from "@heroui/link";
import { Button } from "@heroui/button";
import { Link as RouterLink } from "react-router-dom";
import { useContext } from "react";
import { authContext } from "../contexts/authContext";
import { Avatar, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from "@heroui/react";










export default function Navbar() {

  const { isAuthenticated, user , logout} = useContext(authContext);


  return (
    <HeroUINavbar>
      <NavbarBrand>
        <HeroLink as={RouterLink} to="/" color="foreground" className="font-bold">
          Circle
        </HeroLink>
      </NavbarBrand>
      {isAuthenticated && (
        <NavbarContent className="hidden sm:flex gap-4" justify="center">
          <NavbarItem>
            <HeroLink as={RouterLink} to="/" color="foreground">
              Feed
            </HeroLink>
          </NavbarItem>
          <NavbarItem>
            <HeroLink as={RouterLink} to="/profile" color="foreground">
              Profile
            </HeroLink>
          </NavbarItem>
        </NavbarContent>
      )}


      <NavbarContent justify="end">
        {isAuthenticated ? (
          <NavbarContent as="div" justify="end">
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Avatar
                  isBordered
                  as="button"
                  className="transition-transform"
                  color="secondary"
                  name="Jason Hughes"
                  size="sm"
                  src={user?.photo}
                />
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem key="profile" className="h-14 gap-2">
                  <p className="font-semibold">Signed in as {user?.name}</p>
                  <p className="font-semibold">{user?.email}</p>
                </DropdownItem>
                <DropdownItem onPress={logout} key="logout" color="danger">
                  Log Out
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarContent>


        ) : (
          <>
            <NavbarItem>
              <HeroLink as={RouterLink} to="/auth/signin">
                Sign In
              </HeroLink>
            </NavbarItem>
            <NavbarItem>
              <Button as={RouterLink} to="/auth/signup" color="primary" variant="flat">
                Sign Up
              </Button>
            </NavbarItem>
          </>
        )}
      </NavbarContent>
    </HeroUINavbar>
  );
}
