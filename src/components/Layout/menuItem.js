import { BarChart3, LayoutDashboard, MicVocal, ShoppingBag, Users } from "lucide-react";

export const menuItem = [
    {
        id: "overview",
        icon: LayoutDashboard,
        label: "Overview",
        active: true,
        badge: "New",
    },
    {
        id: "analytics",
        icon: BarChart3,
        label: "Analytics",
        submenu: [
            { id: "overview", label: "Overview" },
            { id: "reports", label: "Reports" },
            { id: "insights", label: "Insights" },
        ],
    },
    {
        id: "artists",
        icon: MicVocal,
        label: "Artists",
        count: "10",
        submenu: [
            { id: "all-users", label: "All Users" },
            { id: "roles", label: "Roles & Permissions" },
            { id: "activity", label: "User Activity" },
        ],
    },
    {
        id: "users",
        icon: Users,
        label: "Users",
        count: "24",
        submenu: [
            { id: "all-users", label: "All Users" },
            { id: "roles", label: "Roles & Permissions" },
            { id: "activity", label: "User Activity" },
        ],
    },
    {
        id: "order",
        icon: ShoppingBag,
        label: "Order",
        submenu: [
            { id: "products", label: "Products" },
            { id: "orders", label: "Orders" },
            { id: "customers", label: "Customers" },
        ],
        badge:4,
    },

]