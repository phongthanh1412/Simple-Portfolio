import { Heading, HStack, Image, Text, VStack, Box } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  return (
    <VStack
      backgroundColor="white"
      borderRadius="md"
      overflow="hidden"
      boxShadow="md"
      align="start"
    >
      {/* Project image */}
      <Image src={imageSrc} alt={title} width="100%" height="200px" objectFit="cover" />

      {/* Content section */}
      <VStack align="start" spacing={3} p={4}>
        <Heading size="md">{title}</Heading>
        <Text color="gray.600">{description}</Text>

        {/* "See more" row */}
        <HStack spacing={2} pt={2}>
          <Text fontWeight="bold">See more</Text>
          <FontAwesomeIcon icon={faArrowRight} size="sm" />
        </HStack>
      </VStack>
    </VStack>
  );
};

export default Card;
