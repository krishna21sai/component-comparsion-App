'use client';

import React from "react";
import {
    ChakraProvider,
    Box,
    Card,
    Image,
    Stack,
    Heading,
    Text,
    Badge,
    Button,
    Input,
    Avatar,
    Switch,
    Alert,
    Checkbox,
    createSystem,
    defaultConfig
} from "@chakra-ui/react";
import { useTheme } from "next-themes";

/* ----------------------------- THEME WRAPPER ----------------------------- */

const system = createSystem(defaultConfig, {
    preflight: {
        scope: ".chakra-reset"
    }
});

function ChakraThemeProvider({ children }: { children: React.ReactNode }) {
    const { theme: currentTheme } = useTheme();
    const isDark = currentTheme === "dark";

    // In v3, we use the system.
    // We rely on the parent configured attributes (class="dark") which next-themes handles.
    // Chakra v3 should pick this up if configured correctly with next-themes.
    // For this simple library view, we just render children wrapped in Provider.

    return (
        <div className="chakra-reset">
            <ChakraProvider value={system}>
                {children}
            </ChakraProvider>
        </div>
    );
}

/* ----------------------------- CARD ----------------------------- */

interface ChakraCardProps {
    data: {
        title: string;
        description: string;
        content: string;
        imageUrl?: string;
        badgeText?: string;
        timestamp?: string;
    };
}

export function ChakraCard({ data }: ChakraCardProps) {
    return (
        <ChakraThemeProvider>
            <Card.Root maxW='sm' borderRadius="2xl" overflow="hidden" boxShadow="none" borderWidth="1px" borderColor="border">
                <Box pos="relative">
                    <Image
                        src={data.imageUrl ?? "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800"}
                        alt={data.title}
                        h="200px"
                        w="100%"
                        objectFit="cover"
                    />
                    {data.badgeText && (
                        <Badge
                            position="absolute"
                            top={4}
                            left={4}
                            colorPalette="blue"
                            variant="solid"
                            borderRadius="full"
                            px={3}
                        >
                            {data.badgeText}
                        </Badge>
                    )}
                </Box>

                <Card.Body>
                    <Stack gap='3'>
                        <Heading size='md'>{data.title}</Heading>
                        <Text fontSize='sm' color='gray.500'>
                            {data.timestamp ?? "Just now"}
                        </Text>
                        <Text>
                            {data.description}
                        </Text>
                        <Text fontSize="sm" color="gray.600">
                            {data.content}
                        </Text>
                    </Stack>
                </Card.Body>
                <Card.Footer>
                    <Button variant='solid' colorPalette='blue' width="full">
                        View Details
                    </Button>
                </Card.Footer>
            </Card.Root>
        </ChakraThemeProvider>
    );
}

/* ----------------------------- BUTTON ----------------------------- */

export function ChakraButton() {
    return (
        <div className="flex flex-col gap-3 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950 items-center w-full max-w-[200px]">
            <ChakraThemeProvider>
                <Text fontSize="xs" fontWeight="bold">Solid Button</Text>
                <Button colorPalette='teal' size='md' width="full">
                    Button
                </Button>
            </ChakraThemeProvider>
        </div>
    );
}

/* ----------------------------- INPUT ----------------------------- */

export function ChakraInput() {
    return (
        <div className="flex flex-col gap-3 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950 w-full">
            <ChakraThemeProvider>
                <Input placeholder='Basic usage' />
            </ChakraThemeProvider>
        </div>
    );
}

/* ----------------------------- AVATAR ----------------------------- */

export function ChakraAvatar() {
    return (
        <div className="flex gap-4 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
            <ChakraThemeProvider>
                <div className="flex -space-x-4">
                    <Avatar.Root>
                        <Avatar.Fallback name='Ryan Florence' />
                        <Avatar.Image src='https://bit.ly/ryan-florence' />
                    </Avatar.Root>
                    <Avatar.Root>
                        <Avatar.Fallback name='Segun Adebayo' />
                        <Avatar.Image src='https://bit.ly/sage-adebayo' />
                    </Avatar.Root>
                    <Avatar.Root>
                        <Avatar.Fallback name='Kent C. Dodds' />
                        <Avatar.Image src='https://bit.ly/kent-c-dodds' />
                    </Avatar.Root>
                </div>
            </ChakraThemeProvider>
        </div>
    );
}

/* ----------------------------- SWITCH ----------------------------- */

export function ChakraSwitch() {
    return (
        <div className="flex items-center gap-4 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
            <ChakraThemeProvider>
                <Text fontSize='sm'>Enable Notifications</Text>
                <Switch.Root colorPalette="teal" defaultChecked>
                    <Switch.HiddenInput />
                    <Switch.Control>
                        <Switch.Thumb />
                    </Switch.Control>
                    <Switch.Label />
                </Switch.Root>
            </ChakraThemeProvider>
        </div>
    );
}

/* ----------------------------- ALERT ----------------------------- */

export function ChakraAlert() {
    return (
        <div className="p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950 max-w-md w-full">
            <ChakraThemeProvider>
                <Alert.Root status='success' borderRadius="md">
                    <Alert.Indicator />
                    <Box>
                        <Alert.Title>Success!</Alert.Title>
                        <Alert.Description>
                            Your changes have been saved.
                        </Alert.Description>
                    </Box>
                </Alert.Root>
            </ChakraThemeProvider>
        </div>
    );
}

/* ----------------------------- CHECKBOX ----------------------------- */

export function ChakraCheckbox() {
    return (
        <div className="flex items-center gap-2 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-950">
            <ChakraThemeProvider>
                <Checkbox.Root defaultChecked>
                    <Checkbox.HiddenInput />
                    <Checkbox.Control>
                        <Checkbox.Indicator />
                    </Checkbox.Control>
                    <Checkbox.Label>Accept Terms</Checkbox.Label>
                </Checkbox.Root>
            </ChakraThemeProvider>
        </div>
    );
}
