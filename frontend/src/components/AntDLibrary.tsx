'use client';

import React, { useState } from "react";
import {
    Card,
    Typography,
    Avatar,
    Button,
    Tag,
    Space,
    Input,
    Switch,
    Checkbox,
    Alert,
    ConfigProvider,
    theme,
} from "antd";
import {
    HeartOutlined,
    ShareAltOutlined,
    DownOutlined,
    MoreOutlined,
} from "@ant-design/icons";
import { useTheme } from "next-themes";

const { Paragraph, Text, Title } = Typography;

/* ----------------------------- THEME WRAPPER ----------------------------- */

function AntDThemeProvider({ children }: { children: React.ReactNode }) {
    const { theme: currentTheme } = useTheme();
    const isDark = currentTheme === "dark";

    return (
        <ConfigProvider
            theme={{
                algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
                token: {
                    colorPrimary: "#3b82f6",
                    borderRadius: 12,
                    fontFamily: "inherit",
                },
            }}
        >
            {children}
        </ConfigProvider>
    );
}

/* ----------------------------- CARD ----------------------------- */

interface AntDCardProps {
    data: {
        title: string;
        description: string;
        content: string;
        imageUrl?: string;
        timestamp?: string;
        badgeText?: string;
    };
}

export function AntDCard({ data }: AntDCardProps) {
    const [expanded, setExpanded] = useState(false);

    return (
        <AntDThemeProvider>
            <Card
                hoverable
                style={{ width: 350 }}
                cover={
                    <div style={{ position: "relative" }}>
                        <img
                            src={
                                data.imageUrl ??
                                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800"
                            }
                            alt={data.title}
                            style={{ width: "100%", height: 220, objectFit: "cover" }}
                        />
                        {data.badgeText && (
                            <Tag
                                color="blue"
                                style={{ position: "absolute", top: 16, left: 16 }}
                            >
                                {data.badgeText}
                            </Tag>
                        )}
                    </div>
                }
                actions={[
                    <HeartOutlined key="like" />,
                    <ShareAltOutlined key="share" />,
                    <DownOutlined
                        key="expand"
                        rotate={expanded ? 180 : 0}
                        onClick={() => setExpanded(!expanded)}
                    />,
                ]}
                extra={<MoreOutlined />}
            >
                <Space align="start">
                    <Avatar style={{ backgroundColor: "#ef4444" }}>
                        {data.title.charAt(0)}
                    </Avatar>
                    <div>
                        <Title level={5} style={{ margin: 0 }}>
                            {data.title}
                        </Title>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                            {data.timestamp ?? "Sep 14, 2016"}
                        </Text>
                    </div>
                </Space>

                <Paragraph style={{ marginTop: 12 }}>
                    {data.description}
                </Paragraph>

                {expanded && (
                    <Paragraph type="secondary">
                        {data.content}
                    </Paragraph>
                )}
            </Card>
        </AntDThemeProvider>
    );
}

/* ----------------------------- BUTTON ----------------------------- */

export function AntDButton() {
    return (
        <div className="flex flex-col gap-3 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950 items-center w-full max-w-[200px]">
            <AntDThemeProvider>
                <Text type="secondary">Primary Button</Text>
                <Button type="primary" block>Button</Button>
            </AntDThemeProvider>
        </div>
    );
}

/* ----------------------------- INPUT ----------------------------- */

export function AntDInput() {
    return (
        <div className="flex flex-col gap-3 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950 w-full">
            <AntDThemeProvider>
                <Input placeholder="Basic usage" />
            </AntDThemeProvider>
        </div>
    );
}

/* ----------------------------- AVATAR ----------------------------- */

export function AntDAvatar() {
    return (
        <div className="flex gap-4 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
            <AntDThemeProvider>
                <Avatar src="https://github.com/shadcn.png" size={48} />
                <Avatar size={48}>KR</Avatar>
            </AntDThemeProvider>
        </div>
    );
}

/* ----------------------------- SWITCH ----------------------------- */

export function AntDSwitch() {
    return (

        <div className="flex items-center gap-4 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
            <AntDThemeProvider>
                <div className="text-sm">Airplane Mode</div>
                <Switch defaultChecked />
            </AntDThemeProvider>
        </div>
    );
}

/* ----------------------------- ALERT ----------------------------- */

export function AntDAlert() {
    return (
        <div className="p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950 max-w-md w-full">
            <AntDThemeProvider>
                <Alert
                    title="Informational Notes"
                    description="Additional description and information."
                    type="info"
                    showIcon
                />
            </AntDThemeProvider>
        </div>
    );
}

/* ----------------------------- CHECKBOX ----------------------------- */

export function AntDCheckbox() {
    return (
        <div className="flex items-center gap-2 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
            <AntDThemeProvider>
                <Checkbox defaultChecked>Accept terms</Checkbox>
            </AntDThemeProvider>
        </div>
    );
}
