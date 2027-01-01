// import { Box, Image, Text, VStack } from "@chakra-ui/react";

// export const SkillCard = (props) => {
//   return (
//     <>
//       <Box
//         bg={"white"}
//         borderRadius={"7px"}
//         border={"2px black solid"}
//         p={"2rem"}
//         m={{ base: "0.5rem" }}
//       >
//         <VStack textAlign={"center"}>
//           <Box>
//             <Image
//               src={props.image}
//               alt={props.skill}
//               h={"45px"}
//               w={"45px"}
//               objectFit={"contain"}
//             />
//           </Box>
//           <Box>
//             <Text
//               color={"black"}
//               mt={"2rem"}
//               fontFamily={"Sora"}
//               fontWeight={"500"}
//             >
//               {props.skill}
//             </Text>
//           </Box>
//         </VStack>
//       </Box>
//     </>
//   );
// };



import { Box, Image, Text, VStack, useColorModeValue } from "@chakra-ui/react";

export const SkillCard = ({ image, skill }) => {
  // Card colours
  const cardBg = useColorModeValue("#FFFFFF", "#101010");

  const borderColor = useColorModeValue("#E4E4E7", "#303030");

  const textColor = useColorModeValue("light.text", "dark.text");

  const hoverBg = useColorModeValue("#F0F0F0", "#181818");

  const hoverBorder = useColorModeValue("#A1A1AA", "#525252");

  // Monochrome logo filter
  const logoFilter = useColorModeValue(
    "grayscale(1) brightness(0)",
    "grayscale(1) brightness(0) invert(1)",
  );

  return (
    <Box
      bg={cardBg}
      border="1px solid"
      borderColor={borderColor}
      borderRadius="10px"
      p={{ base: "18px 10px", md: "24px 12px" }}
      minH={{ base: "125px", md: "155px" }}
      h="100%"
      display="flex"
      alignItems="center"
      justifyContent="center"
      transition="all 0.25s ease"
      cursor="default"
      _hover={{
        transform: "translateY(-5px)",
        bg: hoverBg,
        borderColor: hoverBorder,
        shadow: "md",
      }}
    >
      <VStack
        spacing={{ base: 3, md: 4 }}
        justify="center"
        textAlign="center"
        width="100%"
      >
        {/* Monochrome Skill Logo */}
        <Box
          width={{ base: "42px", md: "50px" }}
          height={{ base: "42px", md: "50px" }}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Image
            src={image}
            alt={`${skill} logo`}
            width="100%"
            height="100%"
            objectFit="contain"
            filter={logoFilter}
            transition="transform 0.25s ease"
            _hover={{
              transform: "scale(1.1)",
            }}
          />
        </Box>

        {/* Skill Name */}
        <Text
          color={textColor}
          fontSize={{ base: "12px", md: "13px" }}
          fontFamily="Sora"
          fontWeight="500"
          textAlign="center"
          lineHeight="1.5"
        >
          {skill}
        </Text>
      </VStack>
    </Box>
  );
};
