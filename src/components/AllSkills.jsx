// import React, { useState, useEffect } from "react";
// import { Grid, HStack, Text, ScaleFade } from "@chakra-ui/react";
// import skills from "../data/Skill";
// import { SkillCard } from "./SkillCard";

// export const AllSkills = () => {
//   const [showFade, setShowFade] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       const { scrollY, innerHeight } = window;
//       const threshold = innerHeight * 0.2; // Adjust as needed

//       if (scrollY > threshold) {
//         setShowFade(true);
//       } else {
//         setShowFade(false);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   return (
//     <>
//       <HStack justifyContent={"center"} m={"2rem"}>
//         <Text
//           fontSize={{ base: "24px", md: "36px", lg: "48px" }}
//           fontFamily={"Sora"}
//         >
//           My
//         </Text>
//         <Text
//           fontSize={{ base: "24px", md: "36px", lg: "48px" }}
//           fontWeight={"bold"}
//           fontFamily={"Sora"}
//         >
//           Skills
//         </Text>
//       </HStack>
//       <Grid
//         templateColumns={{
//           base: "repeat(2, 1fr)",
//           md: "repeat(3, 1fr)",
//           lg: "repeat(6, 1fr)",
//         }}
//         gap={{ base: "0rem", md: "2rem" }}
//         px={{ base: "0", md: "5rem" }}
//         mb={"3rem"}
//       >
//         {skills.map((data, i) => (
//           <ScaleFade key={i} in={showFade}>
//             <SkillCard image={data.image} skill={data.skill} />
//           </ScaleFade>
//         ))}
//       </Grid>
//     </>
//   );
// };

// import React, { useState, useEffect, useRef } from "react";
// import {
//   Grid,
//   HStack,
//   Text,
//   ScaleFade,
//   Input,
//   InputGroup,
//   InputLeftElement,
//   Box,
//   useColorModeValue,
// } from "@chakra-ui/react";
// import { SearchIcon, CloseIcon } from "@chakra-ui/icons";

// import skills from "../data/Skill";
// import { SkillCard } from "./SkillCard";

// export const AllSkills = () => {
//   const [showFade, setShowFade] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const sectionRef = useRef(null);

//   const inputBg = useColorModeValue("white", "#101010");
//   const inputBorder = useColorModeValue("#E4E4E7", "#303030");
//   const placeholderColor = useColorModeValue("#A1A1AA", "#71717A");
//   const mutedColor = useColorModeValue("#71717A", "#A1A1AA");

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setShowFade(true);
//           observer.disconnect();
//         }
//       },
//       { threshold: 0.1 },
//     );

//     if (sectionRef.current) {
//       observer.observe(sectionRef.current);
//     }

//     return () => observer.disconnect();
//   }, []);

//   const filteredSkills = skills.filter((data) =>
//     data.skill.toLowerCase().includes(searchQuery.trim().toLowerCase()),
//   );

//   return (
//     <Box
//       ref={sectionRef}
//       px={{ base: "1rem", md: "3rem", lg: "5rem" }}
//       py="3rem"
//     >
//       {/* Heading */}
//       <HStack justifyContent="center" m="2rem">
//         <Text
//           fontSize={{ base: "24px", md: "36px", lg: "48px" }}
//           fontFamily="Sora"
//         >
//           My
//         </Text>
//         <Text
//           fontSize={{ base: "24px", md: "36px", lg: "48px" }}
//           fontWeight="bold"
//           fontFamily="Sora"
//         >
//           Skills
//         </Text>
//       </HStack>

//       {/* Search */}
//       <Box maxW="420px" mx="auto" mb="2.5rem">
//         <InputGroup>
//           <InputLeftElement pointerEvents="none">
//             <SearchIcon color={placeholderColor} boxSize={4} />
//           </InputLeftElement>

//           <Input
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="Search skills..."
//             bg={inputBg}
//             borderColor={inputBorder}
//             borderRadius="10px"
//             fontFamily="Sora"
//             fontSize="sm"
//             _placeholder={{ color: placeholderColor }}
//             _hover={{ borderColor: mutedColor }}
//             _focus={{
//               borderColor: mutedColor,
//               boxShadow: "none",
//             }}
//           />

//           {searchQuery && (
//             <Box
//               position="absolute"
//               right="12px"
//               top="50%"
//               transform="translateY(-50%)"
//               zIndex={2}
//               cursor="pointer"
//               onClick={() => setSearchQuery("")}
//               color={mutedColor}
//             >
//               <CloseIcon boxSize={3} />
//             </Box>
//           )}
//         </InputGroup>
//       </Box>

//       {/* Skills Grid */}
//       {filteredSkills.length > 0 ? (
//         <Grid
//           templateColumns={{
//             base: "repeat(2, 1fr)",
//             sm: "repeat(3, 1fr)",
//             md: "repeat(4, 1fr)",
//             lg: "repeat(5, 1fr)",
//             xl: "repeat(6, 1fr)",
//           }}
//           gap={{ base: "0.75rem", md: "1.5rem", lg: "2rem" }}
//           mb="3rem"
//         >
//           {filteredSkills.map((data) => (
//             <ScaleFade key={data.skill} in={showFade} initialScale={0.9}>
//               <SkillCard image={data.image} skill={data.skill} />
//             </ScaleFade>
//           ))}
//         </Grid>
//       ) : (
//         <Box textAlign="center" py="4rem" mb="3rem">
//           <Text fontFamily="Sora" fontSize="lg" fontWeight="600">
//             No skills found
//           </Text>
//           <Text color={mutedColor} fontSize="sm" mt={2}>
//             Try searching with a different keyword.
//           </Text>
//         </Box>
//       )}
//     </Box>
//   );
// };


import React, { useState, useEffect, useRef } from "react";
import {
  Grid,
  HStack,
  Text,
  ScaleFade,
  Input,
  InputGroup,
  InputLeftElement,
  Box,
  useColorModeValue,
} from "@chakra-ui/react";
import { SearchIcon, CloseIcon } from "@chakra-ui/icons";

import skills from "../data/Skill";
import { SkillCard } from "./SkillCard";

export const AllSkills = () => {
  const [showFade, setShowFade] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const sectionRef = useRef(null);

  // Theme colours
  const sectionBg = useColorModeValue("light.background", "dark.background");

  const headingColor = useColorModeValue("light.text", "dark.text");

  const inputBg = useColorModeValue("#FFFFFF", "#101010");

  const inputText = useColorModeValue("light.text", "dark.text");

  const inputBorder = useColorModeValue("#E4E4E7", "#303030");

  const placeholderColor = useColorModeValue("#A1A1AA", "#71717A");

  const mutedColor = useColorModeValue("#71717A", "#A1A1AA");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowFade(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filteredSkills = skills.filter((data) =>
    data.skill.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  return (
    <Box
      id="skills"
      ref={sectionRef}
      bg={sectionBg}
      color={headingColor}
      width="100%"
      px={{ base: "1rem", md: "3rem", lg: "5rem" }}
      py={{ base: "3rem", md: "4rem" }}
      transition="background 0.3s ease"
    >
      {/* Heading */}
      <HStack justifyContent="center" m="2rem">
        <Text
          fontSize={{ base: "24px", md: "36px", lg: "48px" }}
          fontFamily="Sora"
          color={headingColor}
        >
          My
        </Text>

        <Text
          fontSize={{ base: "24px", md: "36px", lg: "48px" }}
          fontWeight="bold"
          fontFamily="Sora"
          color={headingColor}
        >
          Skills
        </Text>
      </HStack>

      {/* Search */}
      <Box maxW="420px" mx="auto" mb="2.5rem">
        <InputGroup>
          <InputLeftElement pointerEvents="none">
            <SearchIcon color={placeholderColor} boxSize={4} />
          </InputLeftElement>

          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search skills..."
            bg={inputBg}
            color={inputText}
            borderColor={inputBorder}
            borderRadius="10px"
            fontFamily="Sora"
            fontSize="sm"
            _placeholder={{ color: placeholderColor }}
            _hover={{ borderColor: mutedColor }}
            _focus={{
              borderColor: mutedColor,
              boxShadow: "none",
            }}
          />

          {searchQuery && (
            <Box
              position="absolute"
              right="12px"
              top="50%"
              transform="translateY(-50%)"
              zIndex={2}
              cursor="pointer"
              onClick={() => setSearchQuery("")}
              color={mutedColor}
            >
              <CloseIcon boxSize={3} />
            </Box>
          )}
        </InputGroup>
      </Box>

      {/* Skills Grid */}
      {filteredSkills.length > 0 ? (
        <Grid
          templateColumns={{
            base: "repeat(2, 1fr)",
            sm: "repeat(3, 1fr)",
            md: "repeat(4, 1fr)",
            lg: "repeat(5, 1fr)",
            xl: "repeat(6, 1fr)",
          }}
          gap={{ base: "0.75rem", md: "1.5rem", lg: "2rem" }}
          mb="3rem"
        >
          {filteredSkills.map((data) => (
            <ScaleFade key={data.skill} in={showFade} initialScale={0.9}>
              <SkillCard image={data.image} skill={data.skill} />
            </ScaleFade>
          ))}
        </Grid>
      ) : (
        <Box textAlign="center" py="4rem" mb="3rem">
          <Text
            fontFamily="Sora"
            fontSize="lg"
            fontWeight="600"
            color={headingColor}
          >
            No skills found
          </Text>

          <Text color={mutedColor} fontSize="sm" mt={2}>
            Try searching with a different keyword.
          </Text>
        </Box>
      )}
    </Box>
  );
};
