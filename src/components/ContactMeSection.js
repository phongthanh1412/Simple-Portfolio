import React, { useEffect, useRef } from "react";
import { useFormik } from "formik";
import {
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Select,
  Textarea,
  VStack,
} from "@chakra-ui/react";
import * as Yup from "yup";
import FullScreenSection from "./FullScreenSection";
import useSubmit from "../hooks/useSubmit";
import { useAlertContext } from "../context/alertContext";

const ContactMeSection = () => {
  const { isLoading, response, submit } = useSubmit();
  const { onOpen } = useAlertContext();

  // FORMIK CONFIGURATION
  const formik = useFormik({
    initialValues: {
      firstName: "",
      email: "",
      type: "hireMe",
      comment: "",
    },

    validationSchema: Yup.object({
      firstName: Yup.string()
        .min(2, "Name must be at least 2 characters")
        .required("Name is required"),
      email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),
      type: Yup.string().required("Please select an option"),
      comment: Yup.string()
        .min(10, "Message must be at least 10 characters")
        .required("Message is required"),
    }),

    onSubmit: async (values, { resetForm }) => {
      submit("contact", values);

      // reset will happen only when the response is success (handled below)
    },
  });

  // HANDLE API RESPONSE + ALERT
  useEffect(() => {
    if (response && response.type) {
      if (response.type === "success") {
        onOpen("success", `Thank you ${formik.values.firstName}!`, response.message);
        formik.resetForm();
      } else {
        onOpen("error", "Error", response.message);
      }
    }
  }, [response]);

  return (
    <FullScreenSection
      isDarkBackground
      backgroundColor="#512DA8"
      py={16}
      spacing={8}
    >
      <VStack w="1024px" p={32} alignItems="flex-start">
        <Heading as="h1" id="contactme-section">
          Contact me
        </Heading>

        <Box p={6} rounded="md" w="100%">
          {/* CONNECT FORMIK HANDLE SUBMIT */}
          <form onSubmit={formik.handleSubmit}>
            <VStack spacing={4}>
              {/* FIRST NAME */}
              <FormControl
                isInvalid={formik.touched.firstName && formik.errors.firstName}
              >
                <FormLabel htmlFor="firstName">Name</FormLabel>
                <Input id="firstName" {...formik.getFieldProps("firstName")} />
                <FormErrorMessage>{formik.errors.firstName}</FormErrorMessage>
              </FormControl>

              {/* EMAIL */}
              <FormControl
                isInvalid={formik.touched.email && formik.errors.email}
              >
                <FormLabel htmlFor="email">Email Address</FormLabel>
                <Input
                  id="email"
                  type="email"
                  {...formik.getFieldProps("email")}
                />
                <FormErrorMessage>{formik.errors.email}</FormErrorMessage>
              </FormControl>

              {/* TYPE */}
              <FormControl
                isInvalid={formik.touched.type && formik.errors.type}
              >
                <FormLabel htmlFor="type">Type of enquiry</FormLabel>
                <Select 
                  id="type" 
                  {...formik.getFieldProps("type")}
                  sx={{
                    option: {
                      background: "#1A202C",
                      color: "white"
                    }
                  }}
                >
                  <option value="hireMe" style={{ background: "#1A202C", color: "white" }}>
                    Freelance project proposal
                  </option>
                  <option value="openSource" style={{ background: "#1A202C", color: "white" }}>
                    Open source consultancy session
                  </option>
                  <option value="other" style={{ background: "#1A202C", color: "white" }}>
                    Other
                  </option>
                </Select>
                <FormErrorMessage>{formik.errors.type}</FormErrorMessage>
              </FormControl>

              {/* COMMENT */}
              <FormControl
                isInvalid={formik.touched.comment && formik.errors.comment}
              >
                <FormLabel htmlFor="comment">Your message</FormLabel>
                <Textarea
                  id="comment"
                  height={250}
                  {...formik.getFieldProps("comment")}
                />
                <FormErrorMessage>{formik.errors.comment}</FormErrorMessage>
              </FormControl>

              {/* BUTTON WITH LOADING STATE */}
              <Button
                type="submit"
                colorScheme="purple"
                width="full"
                isLoading={isLoading}
              >
                Submit
              </Button>
            </VStack>
          </form>
        </Box>
      </VStack>
    </FullScreenSection>
  );
};

export default ContactMeSection;
