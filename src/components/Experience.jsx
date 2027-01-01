// import React, { useEffect, useRef, useState } from "react";
// import { useTheme } from "@chakra-ui/react";
// import {
//   Box,
//   HStack,
//   Text,
//   useColorModeValue,
//   Image,
//   Flex,
//   ScaleFade,
//   VStack,
//   List,
//   ListItem,
//   ListIcon,
// } from "@chakra-ui/react";
// import { CheckCircleIcon } from "@chakra-ui/icons";

// const experiences = [
//   {
//     company: "Deutsche Bank",
//     role: "Software Engineer",
//     duration: "Jul 2024 - Present",
//     logo: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Deutsche_Bank_logo_without_wordmark.svg",
//     location: "Trade Finance & Lending",
//     description: [
//       "Migrated 2 enterprise applications from on-premises infrastructure to Google Anthos, developing Kubernetes deployment configurations and Helm charts.",
//       "Developed a Spring Boot-based release orchestration application with a UI, automating release preparation workflows and reducing execution time from an entire working day to just 5 minutes (99% reduction).",
//       "Optimized Oracle SQL queries by improving JOIN operations and eliminating N+1 query patterns, reducing feed generation time from over 1 hour to 10 minutes.",
//       "Integrated Apache Kafka producers and consumers between backend services, enabling asynchronous, event-driven communication with Dead Letter Queue (DLQ) handling.",
//       "Developed and enhanced Spring Boot REST APIs and GraphQL endpoints, implementing request validation, exception handling, database transactions, and backward-compatible API changes.",
//       "Owned the post-go-live release lifecycle, including production deployments, incident resolution, hotfixes, and rollback strategies, using Splunk for production monitoring.",
//       "Worked with GitHub Actions and CI/CD pipelines, integrating security scanning, container image builds, and artifact publishing.",
//     ],
//     technologies: [
//       "Java",
//       "Spring Boot",
//       "Microservices",
//       "Kafka",
//       "Oracle SQL",
//       "GraphQL",
//       "Google Anthos",
//       "Kubernetes",
//       "Helm",
//       "GitHub Actions",
//       "JUnit",
//       "Mockito",
//     ],
//   },
//   {
//     company: "Emertech Innovations",
//     role: "Software Engineering Intern",
//     duration: "Jan 2024 - Jun 2024",
//     logo: "https://cdnv2.cutshort.io/company-static/5fcfa88e73308055eadfcb07/user_uploaded_data/logos/Emertech_Logo_icon_1RmqlFyA.png",
//     location: "Blockchain & Application Development",
//     description: [
//       "Led frontend engineering initiatives in collaboration with 2 senior developers, contributing to the development of web and mobile application features.",
//       "Developed application interfaces and features using Next.js, React Native, Redux, and Tailwind CSS.",
//       "Explored Zero-Knowledge Proofs (ZKPs) and blockchain-based solutions for compliance, data traceability, and secure information verification.",
//       "Translated client requirements into technical solutions through requirement analysis, application modeling, prototyping, and Figma designs.",
//       "Presented technical solutions and product demonstrations to clients, executives, and government officials.",
//     ],
//     technologies: [
//       "Next.js",
//       "React",
//       "React Native",
//       "Redux",
//       "Tailwind CSS",
//       "Figma",
//       "Blockchain",
//       "Zero-Knowledge Proofs",
//     ],
//   },
// ];

// export const Experience = () => {
//   const theme = useTheme();
//   const { colors } = theme;

//   const sectionRef = useRef(null);
//   const [showFade, setShowFade] = useState(false);

//   const textColor = useColorModeValue(colors.dark.text, colors.light.text);

//   const mutedColor = useColorModeValue("#A1A1AA", "#D4D4D8");

//   const cardBg = useColorModeValue(
//     "rgba(255,255,255,0.02)",
//     "rgba(255,255,255,0.02)",
//   );

//   useEffect(() => {
//     const element = sectionRef.current;

//     if (!element) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setShowFade(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.1 },
//     );

//     observer.observe(element);

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <Box
//       bg={useColorModeValue(colors.dark.background, colors.light.background)}
//       p={{ base: "1rem", md: "2rem" }}
//       w="100%"
//       pb="5rem"
//       id="experience"
//     >
//       {/* Section Heading */}
//       <HStack justifyContent="center" mb="3rem" spacing={2}>
//         <Text
//           fontSize={{ base: "24px", md: "36px", lg: "48px" }}
//           fontFamily="Sora"
//           color={textColor}
//         >
//           My
//         </Text>

//         <Text
//           fontSize={{ base: "24px", md: "36px", lg: "48px" }}
//           fontWeight="bold"
//           fontFamily="Sora"
//           color={textColor}
//         >
//           Experience
//         </Text>
//       </HStack>

//       <ScaleFade in={showFade} transition={{ duration: 0.6 }}>
//         <VStack
//           ref={sectionRef}
//           spacing={6}
//           px={{ base: "5px", md: "60px", lg: "136px" }}
//           align="stretch"
//         >
//           {experiences.map((experience, index) => (
//             <Box
//               key={experience.company}
//               border="1px solid #71717A"
//               borderRadius="10px"
//               width="100%"
//               bg={cardBg}
//               overflow="hidden"
//               transition="all 0.3s ease"
//               _hover={{
//                 borderColor: "#A1A1AA",
//                 transform: "translateY(-3px)",
//               }}
//             >
//               {/* Company Header */}
//               <Flex
//                 direction={{ base: "column", md: "row" }}
//                 justify="space-between"
//                 align={{ base: "flex-start", md: "center" }}
//                 p={{ base: "20px", md: "24px" }}
//                 gap={3}
//               >
//                 <HStack spacing={4} align="center">
//                   <Image
//                     src={experience.logo}
//                     alt={`${experience.company} logo`}
//                     borderRadius="7px"
//                     h={{ base: "32px", md: "42px" }}
//                     w={{ base: "32px", md: "42px" }}
//                     objectFit="contain"
//                     bg="white"
//                     p="3px"
//                   />

//                   <Box>
//                     <Text
//                       color={textColor}
//                       fontSize={{ base: "17px", md: "23px" }}
//                       fontFamily="Sora"
//                       fontWeight="600"
//                     >
//                       {experience.company}
//                     </Text>

//                     <Text
//                       color={mutedColor}
//                       fontSize={{ base: "13px", md: "15px" }}
//                       fontFamily="Sora"
//                     >
//                       {experience.role}
//                     </Text>
//                   </Box>
//                 </HStack>

//                 <Box textAlign={{ base: "left", md: "right" }}>
//                   <Text
//                     color={textColor}
//                     fontFamily="Sora"
//                     fontSize={{ base: "13px", md: "15px" }}
//                     fontWeight="500"
//                   >
//                     {experience.duration}
//                   </Text>

//                   <Text color={mutedColor} fontSize="12px" mt={1}>
//                     {experience.location}
//                   </Text>
//                 </Box>
//               </Flex>

//               {/* Experience Details */}
//               <Box px={{ base: "20px", md: "24px" }} pb="20px">
//                 <List spacing={3}>
//                   {experience.description.map((point, i) => (
//                     <ListItem
//                       key={i}
//                       display="flex"
//                       alignItems="flex-start"
//                       color={mutedColor}
//                       fontSize={{ base: "13px", md: "14px" }}
//                       lineHeight="1.8"
//                     >
//                       <ListIcon as={CheckCircleIcon} color="#38A169" mt="5px" />
//                       {point}
//                     </ListItem>
//                   ))}
//                 </List>

//                 {/* Technology Stack */}
//                 <Box mt={5}>
//                   <Text
//                     color={textColor}
//                     fontSize="13px"
//                     fontWeight="600"
//                     fontFamily="Sora"
//                     mb={3}
//                   >
//                     Technologies & Tools
//                   </Text>

//                   <Flex wrap="wrap" gap={2}>
//                     {experience.technologies.map((tech) => (
//                       <Box
//                         key={tech}
//                         px={3}
//                         py={1}
//                         border="1px solid #52525B"
//                         borderRadius="5px"
//                         color={mutedColor}
//                         fontSize="12px"
//                         fontFamily="Sora"
//                         transition="all 0.2s ease"
//                         _hover={{
//                           borderColor: "#38A169",
//                           color: textColor,
//                         }}
//                       >
//                         {tech}
//                       </Box>
//                     ))}
//                   </Flex>
//                 </Box>
//               </Box>
//             </Box>
//           ))}
//         </VStack>
//       </ScaleFade>
//     </Box>
//   );
// };


import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  HStack,
  Text,
  Image,
  Flex,
  ScaleFade,
  VStack,
  List,
  ListItem,
  Divider,
  useColorModeValue,
} from "@chakra-ui/react";

const experiences = [
  {
    company: "Deutsche Bank",
    role: "Software Engineer",
    duration: "Jul 2024 - Present",
    domain: "Trade Finance & Lending",
    logo: "https://cdn.simpleicons.org/deutschebank/000000",
    description: [
      "Migrated 2 enterprise applications from on-premises infrastructure to Google Anthos, contributing to cloud-native application modernization.",
      "Independently developing Helm charts for Kubernetes deployments using internal technical documentation and deployment specifications.",
      "Built a Spring Boot-based release orchestration application with a UI, automating release preparation workflows and reducing execution time from an entire working day to just 5 minutes (99% reduction).",
      "Optimized Oracle SQL queries by improving JOIN operations and eliminating N+1 query patterns, reducing feed generation time from over 1 hour to 10 minutes.",
      "Integrated Apache Kafka producers and consumers between backend services, enabling asynchronous, event-driven communication with Dead Letter Queue (DLQ) handling.",
      "Developed and enhanced Spring Boot REST APIs and GraphQL endpoints, implementing request validation, exception handling, database transactions, and backward-compatible API changes.",
      "Owned the post-go-live release lifecycle, including production deployments, incident resolution, hotfixes, and rollback strategies.",
      "Enhanced CI/CD pipelines using GitHub Actions, integrating Prisma and JFrog Xray security scans, Jib container image builds, and Artifactory publishing.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Microservices",
      "Apache Kafka",
      "Oracle SQL",
      "GraphQL",
      "Google Anthos",
      "Kubernetes",
      "Helm",
      "GitHub Actions",
      "JUnit",
      "Mockito",
      "Liquibase",
      "Docker",
    ],
  },
  {
    company: "Emertech Innovations",
    role: "Software Engineering Intern",
    duration: "Jan 2024 - Jun 2024",
    domain: "Blockchain & Application Development",
    logo: "https://cdnv2.cutshort.io/company-static/5fcfa88e73308055eadfcb07/user_uploaded_data/logos/Emertech_Logo_icon_1RmqlFyA.png",
    description: [
      "Collaborated with senior developers to build and enhance web and mobile application features.",
      "Developed application interfaces and frontend functionality using Next.js, React Native, Redux, and Tailwind CSS.",
      "Explored Zero-Knowledge Proofs (ZKPs) and blockchain-based solutions for compliance, data traceability, and secure information verification.",
      "Translated client requirements into technical solutions through requirement analysis, application modeling, prototyping, and Figma designs.",
      "Presented technical solutions and product demonstrations to clients, executives, and government officials.",
    ],
    technologies: [
      "Next.js",
      "React",
      "React Native",
      "Redux",
      "Tailwind CSS",
      "Figma",
      "Blockchain",
      "Zero-Knowledge Proofs",
    ],
  },
];

export const Experience = () => {
  const sectionRef = useRef(null);
  const [showFade, setShowFade] = useState(false);

  // Monochrome theme
  const pageBg = useColorModeValue("#FFFFFF", "#080808");
  const cardBg = useColorModeValue("#FFFFFF", "#101010");
  const headingColor = useColorModeValue("#18181B", "#FAFAFA");
  const primaryText = useColorModeValue("#27272A", "#E4E4E7");
  const secondaryText = useColorModeValue("#52525B", "#A1A1AA");
  const mutedText = useColorModeValue("#71717A", "#85858F");
  const borderColor = useColorModeValue("#E4E4E7", "#303030");
  const tagBg = useColorModeValue("#F4F4F5", "#181818");
  const tagBorder = useColorModeValue("#D4D4D8", "#383838");
  const hoverBg = useColorModeValue("#E4E4E7", "#27272A");
  const hoverBorder = useColorModeValue("#A1A1AA", "#52525B");
  const logoFilter = "grayscale(1) brightness(0)";

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowFade(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      id="experience"
      bg={pageBg}
      width="100%"
      py={{ base: "55px", md: "75px", lg: "90px" }}
      px={{ base: "16px", md: "32px" }}
      transition="background 0.3s ease"
    >
      {/* Heading */}
      <HStack justify="center" spacing={2} mb={{ base: "35px", md: "50px" }}>
        <Text
          fontSize={{ base: "28px", md: "38px", lg: "46px" }}
          fontFamily="Sora"
          fontWeight="400"
          color={headingColor}
        >
          My
        </Text>

        <Text
          fontSize={{ base: "28px", md: "38px", lg: "46px" }}
          fontFamily="Sora"
          fontWeight="700"
          color={headingColor}
        >
          Experience
        </Text>
      </HStack>

      {/* Experience Cards */}
      <ScaleFade in={showFade} transition={{ enter: { duration: 0.6 } }}>
        <VStack
          ref={sectionRef}
          spacing={{ base: 5, md: 6 }}
          width="100%"
          maxW="1240px"
          mx="auto"
          align="stretch"
        >
          {experiences.map((experience) => (
            <Box
              key={experience.company}
              bg={cardBg}
              border="1px solid"
              borderColor={borderColor}
              borderRadius="12px"
              overflow="hidden"
              transition="all 0.25s ease"
              _hover={{
                borderColor: hoverBorder,
                transform: "translateY(-3px)",
                shadow: "lg",
              }}
            >
              {/* Company Header */}
              <Flex
                justify="space-between"
                align={{ base: "flex-start", md: "center" }}
                direction={{ base: "column", md: "row" }}
                gap={4}
                px={{ base: 5, md: 7 }}
                pt={{ base: 5, md: 6 }}
                pb={5}
              >
                <HStack spacing={4} align="center">
                  <Flex
                    width="46px"
                    height="46px"
                    minW="46px"
                    bg="white"
                    border="1px solid"
                    borderColor="#E4E4E7"
                    borderRadius="9px"
                    align="center"
                    justify="center"
                    overflow="hidden"
                  >
                    <Image
                      src={experience.logo}
                      alt={`${experience.company} logo`}
                      width="36px"
                      height="36px"
                      objectFit="contain"
                      filter={logoFilter}
                      fallback={
                        <Text color="#18181B" fontWeight="bold">
                          {experience.company === "Deutsche Bank" ? "DB" : "EI"}
                        </Text>
                      }
                    />
                  </Flex>

                  <Box>
                    <Text
                      fontFamily="Sora"
                      fontSize={{ base: "18px", md: "22px" }}
                      fontWeight="650"
                      color={primaryText}
                      lineHeight="1.4"
                    >
                      {experience.company}
                    </Text>

                    <Text
                      fontSize={{ base: "13px", md: "14px" }}
                      color={secondaryText}
                      mt={1}
                    >
                      {experience.role}
                    </Text>
                  </Box>
                </HStack>

                <Box
                  textAlign={{ base: "left", md: "right" }}
                  pl={{ base: "60px", md: 0 }}
                >
                  <Text
                    color={primaryText}
                    fontSize={{ base: "13px", md: "14px" }}
                    fontWeight="600"
                    fontFamily="Sora"
                  >
                    {experience.duration}
                  </Text>

                  <Text color={mutedText} fontSize="12px" mt={1}>
                    {experience.domain}
                  </Text>
                </Box>
              </Flex>

              <Divider borderColor={borderColor} />

              {/* Responsibilities */}
              <Box px={{ base: 5, md: 7 }} py={{ base: 5, md: 6 }}>
                <List spacing={{ base: 3, md: 3.5 }}>
                  {experience.description.map((point, i) => (
                    <ListItem
                      key={i}
                      display="flex"
                      alignItems="flex-start"
                      color={secondaryText}
                      fontSize={{ base: "13px", md: "14px" }}
                      lineHeight="1.8"
                    >
                      <Box
                        width="6px"
                        height="6px"
                        minW="6px"
                        borderRadius="full"
                        bg={mutedText}
                        mt="11px"
                        mr={3}
                      />

                      <Text as="span">{point}</Text>
                    </ListItem>
                  ))}
                </List>

                {/* Technology Stack */}
                <Box mt={{ base: 6, md: 7 }}>
                  <Text
                    color={primaryText}
                    fontSize="13px"
                    fontWeight="700"
                    fontFamily="Sora"
                    mb={3}
                  >
                    Technologies & Tools
                  </Text>

                  <Flex wrap="wrap" gap={2}>
                    {experience.technologies.map((tech) => (
                      <Box
                        key={tech}
                        px={3}
                        py="5px"
                        bg={tagBg}
                        border="1px solid"
                        borderColor={tagBorder}
                        borderRadius="6px"
                        color={secondaryText}
                        fontSize="11px"
                        fontWeight="500"
                        letterSpacing="0.1px"
                        transition="all 0.2s ease"
                        _hover={{
                          borderColor: hoverBorder,
                          color: primaryText,
                          bg: hoverBg,
                        }}
                      >
                        {tech}
                      </Box>
                    ))}
                  </Flex>
                </Box>
              </Box>
            </Box>
          ))}
        </VStack>
      </ScaleFade>
    </Box>
  );
};
