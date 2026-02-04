'use client';

import * as React from "react";
import {
    Card,
    CardHeader,
    CardMedia,
    CardContent,
    CardActions,
    Collapse,
    Avatar,
    IconButton,
    Typography,
    Button,
    TextField,
    Switch,
    Alert,
    Checkbox,
    Stack,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useTheme } from "next-themes";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MoreVertIcon from "@mui/icons-material/MoreVert";

/* ----------------------------- THEME WRAPPER ----------------------------- */

function MuiThemeProvider({ children }: { children: React.ReactNode }) {
    const { theme: currentTheme } = useTheme();
    const isDark = currentTheme === "dark";

    const theme = React.useMemo(
        () =>
            createTheme({
                palette: {
                    mode: isDark ? "dark" : "light",
                    ...(isDark && {
                        background: {
                            paper: "#141414",
                            default: "#141414",
                        },
                    }),
                },
            }),
        [isDark]
    );

    return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}

/* ----------------------------- CARD ----------------------------- */

interface MaterialUICardProps {
    data: {
        title: string;
        description: string;
        content: string;
        imageUrl?: string;
        timestamp?: string;
    };
}

export function MaterialUICard({ data }: MaterialUICardProps) {
    const [expanded, setExpanded] = React.useState(false);

    return (
        <MuiThemeProvider>
            <Card sx={{ maxWidth: 345 }}>
                <CardHeader
                    avatar={
                        <Avatar sx={{ bgcolor: "primary.main" }}>
                            {data.title.charAt(0)}
                        </Avatar>
                    }
                    action={
                        <IconButton>
                            <MoreVertIcon />
                        </IconButton>
                    }
                    title={data.title}
                    subheader={data.timestamp ?? "September 14, 2016"}
                />

                <CardMedia
                    component="img"
                    height="194"
                    image={
                        data.imageUrl ??
                        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800"
                    }
                    alt={data.title}
                />

                <CardContent>
                    <Typography variant="body2" color="text.secondary">
                        {data.description}
                    </Typography>
                </CardContent>

                <CardActions disableSpacing>
                    <IconButton>
                        <FavoriteIcon />
                    </IconButton>
                    <IconButton>
                        <ShareIcon />
                    </IconButton>
                    <IconButton
                        onClick={() => setExpanded(!expanded)}
                        sx={{
                            marginLeft: "auto",
                            transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "0.2s",
                        }}
                    >
                        <ExpandMoreIcon />
                    </IconButton>
                </CardActions>

                <Collapse in={expanded} timeout="auto" unmountOnExit>
                    <CardContent>
                        <Typography variant="subtitle2">Details</Typography>
                        <Typography variant="body2" color="text.secondary">
                            {data.content}
                        </Typography>
                    </CardContent>
                </Collapse>
            </Card>
        </MuiThemeProvider>
    );
}

/* ----------------------------- BUTTON ----------------------------- */

export function MaterialUIButton() {
    return (
        <div className="flex flex-col gap-3 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950 items-center w-full max-w-[200px]">
            <MuiThemeProvider>
                <Typography variant="caption">Contained Button</Typography>
                <Button variant="contained" fullWidth>Button</Button>
            </MuiThemeProvider>
        </div>
    );
}

/* ----------------------------- INPUT ----------------------------- */

export function MaterialUIInput() {
    return (
        <div className="flex flex-col gap-3 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950 w-full">
            <MuiThemeProvider>
                <TextField
                    label="Email Address"
                    placeholder="name@example.com"
                    fullWidth
                    size="small"
                />
            </MuiThemeProvider>
        </div>
    );
}

/* ----------------------------- AVATAR ----------------------------- */

export function MaterialUIAvatar() {
    return (
        <div className="flex gap-4 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
            <MuiThemeProvider>
                <Avatar src="https://github.com/shadcn.png" />
                <Avatar>KR</Avatar>
            </MuiThemeProvider>
        </div>

    );
}

/* ----------------------------- SWITCH ----------------------------- */

export function MaterialUISwitch() {
    return (
        <div className="flex items-center gap-4 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
            <MuiThemeProvider>
                <Typography>Off</Typography>
                <Switch defaultChecked />
                <Typography>On</Typography>
            </MuiThemeProvider>
        </div>
    );
}

/* ----------------------------- ALERT ----------------------------- */

export function MaterialUIAlert() {
    return (
        <div className="p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950 max-w-md w-full">
            <MuiThemeProvider>
                <Alert severity="info">
                    This is a Material UI Alert
                </Alert>
            </MuiThemeProvider>
        </div>
    );
}

/* ----------------------------- CHECKBOX ----------------------------- */

export function MaterialUICheckbox() {
    return (
        <div className="flex items-center gap-2 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
            <MuiThemeProvider>
                <Checkbox />
                <Typography>Accept terms</Typography>
            </MuiThemeProvider>
        </div>
    );
}
